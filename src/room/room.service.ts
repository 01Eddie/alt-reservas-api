import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReservationDto } from './dto/createReservation.dto';
import { endOfDay } from "date-fns";
@Injectable()
export class RoomService {
    constructor(private prisma: PrismaService) {}

  async createRoom(name: string) {
    return this.prisma.room.create({
      data: { name },
    });
  }

  async listRooms() {
    return this.prisma.room.findMany();
  }

  async listReservations(dateFirst: Date, dateEnd: Date) {
    const lessOneDay = new Date(dateFirst);
    const resultOneDay = lessOneDay.setDate(lessOneDay.getDate() - 1);
    const dateFirstModified = new Date(resultOneDay);
    const dayEnd = endOfDay(dateEnd);
    
    return this.prisma.reservation.findMany({
      where: {
        date: {
          gte: dateFirstModified,
          lte: dayEnd,
        },
      },
      include: { user: { select: { id: true, name: true, email: true }}, room: true },
    });
  }

  async createReservation(data: CreateReservationDto) {
    const reservationDate = new Date(data.date);

    // validar que no exista una reserva previa en esa sala, fecha y hora
    const exists = await this.prisma.reservation.findFirst({
      where: {
        roomId: data.roomId,
        date: reservationDate,
        hour: data.hour,
      },
    });

    if (exists) {
      throw new BadRequestException('La sala fue reservada previamente');
    }

    return this.prisma.reservation.create({
      data: {
        userId: data.userId,
        roomId: data.roomId,
        date: reservationDate,
        hour: data.hour,
      },
    });
  }

  async availableRooms(date: Date, hour: number) {
    // todas las salas activas
    const rooms = await this.prisma.room.findMany({
      where: { status: 'ACTIVE' },
    });

    // reservas existentes para esa fecha y hora
    const reservations = await this.prisma.reservation.findMany({
      where: {
        date,
        hour,
      },
      select: { roomId: true },
    });

    const reservedRoomIds = reservations.map(r => r.roomId);

    // filtrar solo las que no están reservadas
    return rooms.filter(room => !reservedRoomIds.includes(room.id));
  }
}
