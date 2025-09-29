import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { RoomService } from './room.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateReservationDto } from './dto/createReservation.dto';
import { CreateRoomDto } from './dto/createRoom.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('room')
@Controller('room')
export class RoomController {
    constructor(private readonly roomService: RoomService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('create-room')
  @ApiOperation({ summary: 'Crear sala' })
  @ApiResponse({ status: 201, description: 'Sala creada' })
  async createRoom(@Body() body: CreateRoomDto) {
    return this.roomService.createRoom(body.name);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('list-rooms')
  @ApiOperation({ summary: 'Listar sala' })
  @ApiResponse({ status: 200, description: 'Lista de salas' })
  async listRooms() {
    return this.roomService.listRooms();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('list-reservations')
  @ApiOperation({ summary: 'Listar reservas' })
  @ApiResponse({ status: 200, description: 'Lista de reservas' })
  async listReservations(
    @Query('date-first') dateFirst: string,
    @Query('date-end') dateEnd: string,
  ) {
    return this.roomService.listReservations(new Date(dateFirst), new Date(dateEnd));
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('create-reservation')
  @ApiOperation({ summary: 'Crear reserva' })
  @ApiResponse({ status: 201, description: 'Reserva creada' })
  async createReservation(
    @Body() body: CreateReservationDto,
  ) {
    return this.roomService.createReservation(body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('available-room')
  @ApiOperation({ summary: 'Salas disponibles' })
  @ApiResponse({ status: 200, description: 'Lista de salas disponibles' })
  async availableRoom(
    @Query('date') date: string,
    @Query('hour') hour: string,
  ) {
    return this.roomService.availableRooms(new Date(date), Number(hour));
  }
}
