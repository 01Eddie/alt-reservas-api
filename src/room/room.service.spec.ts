import { Test, TestingModule } from '@nestjs/testing';
import { RoomService } from './room.service';
import { PrismaService } from '../prisma/prisma.service';
import { BadRequestException } from '@nestjs/common';

describe('RoomService', () => {
  let service: RoomService;
  let prisma: PrismaService;

  const mockPrismaService = {
    room: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
    reservation: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RoomService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<RoomService>(RoomService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createRoom', () => {
    it('should create a room', async () => {
      const room = { id: 1, name: 'Sala A' };
      prisma.room.create = jest.fn().mockResolvedValue(room);

      const result = await service.createRoom('Sala A');
      expect(result).toEqual(room);
      expect(prisma.room.create).toHaveBeenCalledWith({ data: { name: 'Sala A' } });
    });
  });

  describe('listRooms', () => {
    it('should return all rooms', async () => {
      const rooms = [{ id: 1, name: 'Sala A' }, { id: 2, name: 'Sala B' }];
      prisma.room.findMany = jest.fn().mockResolvedValue(rooms);

      const result = await service.listRooms();
      expect(result).toEqual(rooms);
      expect(prisma.room.findMany).toHaveBeenCalled();
    });
  });

  describe('listReservations', () => {
    it('should return reservations between two dates', async () => {
      const reservations = [{ id: 1, user: {}, room: {} }];
      const start = new Date('2025-09-28');
      const end = new Date('2025-09-29');

      prisma.reservation.findMany = jest.fn().mockResolvedValue(reservations);

      const result = await service.listReservations(start, end);
      expect(result).toEqual(reservations);
      expect(prisma.reservation.findMany).toHaveBeenCalledWith({
        where: { date: { gte: start, lte: end } },
        include: { user: true, room: true },
      });
    });
  });

  describe('createReservation', () => {
    it('Realizar la reserva si no hay ningún conflicto', async () => {
      const data = { userId: 1, roomId: 1, date: '2025-09-28', hour: 10 };
      prisma.reservation.findFirst = jest.fn().mockResolvedValue(null);
      const created = { id: 1, ...data };
      prisma.reservation.create = jest.fn().mockResolvedValue(created);

      const result = await service.createReservation(data);
      expect(result).toEqual(created);
      expect(prisma.reservation.findFirst).toHaveBeenCalledWith({
        where: {
          roomId: 1,
          date: new Date(data.date),
          hour: data.hour,
        },
      });
    });

    it('Mostrar BadRequestException si la reserva existe', async () => {
      const data = { userId: 1, roomId: 1, date: '2025-09-28', hour: 10 };
      prisma.reservation.findFirst = jest.fn().mockResolvedValue({ id: 1 });

      await expect(service.createReservation(data)).rejects.toThrow(BadRequestException);
    });
  });

  describe('availableRooms', () => {
    it('Mostrar las Salas que no están reservadas en ese hora y dia', async () => {
      const date = new Date('2025-09-28');
      const hour = 10;
      const rooms = [
        { id: 1, name: 'Sala A', status: 'ACTIVE' },
        { id: 2, name: 'Sala B', status: 'ACTIVE' },
      ];
      const reservations = [{ roomId: 1 }];

      prisma.room.findMany = jest.fn().mockResolvedValue(rooms);
      prisma.reservation.findMany = jest.fn().mockResolvedValue(reservations);

      const result = await service.availableRooms(date, hour);
      expect(result).toEqual([{ id: 2, name: 'Sala B', status: 'ACTIVE' }]);
    });
  });
});
