import { Test, TestingModule } from '@nestjs/testing';
import { RoomController } from './room.controller';
import { RoomService } from './room.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateRoomDto } from './dto/createRoom.dto';
import { CreateReservationDto } from './dto/createReservation.dto';

describe('RoomController', () => {
  let controller: RoomController;
  let roomService: RoomService;

   // Mock de RoomService
   const mockRoomService = {
    createRoom: jest.fn(),
    listRooms: jest.fn(),
    listReservations: jest.fn(),
    createReservation: jest.fn(),
    availableRooms: jest.fn(),
  };

  // Mock de AuthGuard para ignorar validación JWT
  const mockAuthGuard = {
    canActivate: jest.fn(() => true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RoomController],
      providers: [
        { provide: RoomService, useValue: mockRoomService },
      ],
    })
    .overrideGuard(AuthGuard('jwt'))
    .useValue(mockAuthGuard)
    .compile();

    controller = module.get<RoomController>(RoomController);
    roomService = module.get<RoomService>(RoomService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createRoom', () => {
    it('Llama al metodo RoomService.createRoom y devolver el resultado creado', async () => {
      const dto: CreateRoomDto = { name: 'Sala 1' };
      mockRoomService.createRoom.mockResolvedValue({ id: 1, name: dto.name });

      const result = await controller.createRoom(dto);

      expect(result).toEqual({ id: 1, name: 'Sala 1' });
      expect(mockRoomService.createRoom).toHaveBeenCalledWith(dto.name);
    });
  });

  describe('listRooms', () => {
    it('Retorna la lista de Salas disponibles', async () => {
      const rooms = [{ id: 1, name: 'Sala A' }];
      mockRoomService.listRooms.mockResolvedValue(rooms);

      const result = await controller.listRooms();

      expect(result).toEqual(rooms);
      expect(mockRoomService.listRooms).toHaveBeenCalled();
    });
  });

  describe('listReservations', () => {
    it('retorna lista de reservas', async () => {
      const reservations = [{ id: 1, roomId: 1 }];
      const dateFirst = new Date('2025-01-01');
      const dateEnd = new Date('2025-01-02');
      mockRoomService.listReservations.mockResolvedValue(reservations);

      const result = await controller.listReservations('2025-01-01', '2025-01-02');

      expect(result).toEqual(reservations);
      expect(mockRoomService.listReservations).toHaveBeenCalledWith(dateFirst, dateEnd);
    });
  });

  describe('createReservation', () => {
    it('Llama al método RoomService.createReservation y devolver el resultado.', async () => {
      const dto: CreateReservationDto = { roomId: 1, userId: 1, date: String(new Date()), hour: 10 };
      mockRoomService.createReservation.mockResolvedValue({ id: 1, ...dto });

      const result = await controller.createReservation(dto);

      expect(result).toEqual({ id: 1, ...dto });
      expect(mockRoomService.createReservation).toHaveBeenCalledWith(dto);
    });
  });

  describe('availableRoom', () => {
    it('Mostrar las Salas disponibles', async () => {
      const rooms = [{ id: 1, name: 'Sala 1' }];
      mockRoomService.availableRooms.mockResolvedValue(rooms);

      const result = await controller.availableRoom('2025-01-01', '10');

      expect(result).toEqual(rooms);
      expect(mockRoomService.availableRooms).toHaveBeenCalledWith(new Date('2025-01-01'), 10);
    });
  });

});
