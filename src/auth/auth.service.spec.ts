import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { MailerService } from '../mailer/mailer.service';
import * as bcrypt from 'bcrypt';
import { BadRequestException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { addMinutes } from 'date-fns';


describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let mailer: MailerService;

  const mockJwtService = { signAsync: jest.fn() };
  const mockMailerService = { sendPasswordReset: jest.fn() };

  const mockPrismaService = {
    user: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    passwordReset: {
      create: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: MailerService, useValue: mockMailerService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
    jwtService = module.get<JwtService>(JwtService);
    mailer = module.get<MailerService>(MailerService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    it('should hash password and create user', async () => {
      const data = { name: 'Eddie', email: 'eddie@example.com', password: '123456' };
      const hashedPassword = await bcrypt.hash(data.password, 10);
      mockPrismaService.user.create.mockResolvedValue({ id: 1, ...data, password: hashedPassword });

      const result = await service.register(data);

      expect(mockPrismaService.user.create).toHaveBeenCalledWith({
        data: { ...data, password: expect.any(String) },
      });
      expect(result).toEqual({ message: 'Usuario registrado exitosamente!', userId: 1 });
    });
  });

  describe('login', () => {
    it('retornar el token de acceso si las credenciales son correctas', async () => {
      const user = { id: 1, email: 'eddie@example.com', password: await bcrypt.hash('123456', 10) };
      mockPrismaService.user.findUnique.mockResolvedValue(user);
      mockJwtService.signAsync.mockResolvedValue('token123');

      const result = await service.login(user.email, '123456');

      expect(result).toEqual({ access_token: 'token123' });
      expect(mockJwtService.signAsync).toHaveBeenCalledWith({ sub: user.id, email: user.email });
    });

    it('throw UnauthorizedException si el user no fue encontrado', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.login('test@test.com', '123456')).rejects.toThrow(UnauthorizedException);
    });

    it('throw UnauthorizedException si el password es incorrecto', async () => {
      const user = { id: 1, email: 'eddie@example.com', password: await bcrypt.hash('123456', 10) };
      mockPrismaService.user.findUnique.mockResolvedValue(user);

      await expect(service.login(user.email, 'wrongpass')).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('requestPasswordReset', () => {
    it('reset token and enviar email para recuperar contrasena', async () => {
      const user = { id: 1, email: 'eddie@example.com' };
      mockPrismaService.user.findUnique.mockResolvedValue(user);
      mockPrismaService.passwordReset.create.mockResolvedValue({ token: 'abc123', userId: 1, expiresAt: addMinutes(new Date(), 15) });
      mockMailerService.sendPasswordReset.mockResolvedValue(undefined);

      const result = await service.requestPasswordReset(user.email);

      expect(mockPrismaService.passwordReset.create).toHaveBeenCalledWith(expect.objectContaining({
        data: expect.objectContaining({ userId: user.id, token: expect.any(String) }),
      }));
      expect(mockMailerService.sendPasswordReset).toHaveBeenCalledWith(user.email, expect.any(String));
      expect(result).toEqual({ message: 'Correo de recuperación enviado, revisar su bandeja de entrada para recuperar su contrasena' });
    });

    it('throw NotFoundException si el user no fue encontrado', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);
      await expect(service.requestPasswordReset('noexist@test.com')).rejects.toThrow(NotFoundException);
    });
  });

  describe('resetPassword', () => {
    it('Actualizar el password si token es valido', async () => {
      const reset = { id: 1, token: 'abc123', userId: 1, expiresAt: addMinutes(new Date(), 15) };
      mockPrismaService.passwordReset.findUnique.mockResolvedValue(reset);
      mockPrismaService.user.update.mockResolvedValue({});
      mockPrismaService.passwordReset.delete.mockResolvedValue({});

      const result = await service.resetPassword('abc123', 'newpassword');

      expect(mockPrismaService.user.update).toHaveBeenCalledWith(expect.objectContaining({
        where: { id: reset.userId },
        data: { password: expect.any(String) },
      }));
      expect(mockPrismaService.passwordReset.delete).toHaveBeenCalledWith({ where: { id: reset.id } });
      expect(result).toEqual({ message: 'Contraseña actualizada correctamente' });
    });

    it('Generar una excepción BadRequestException si el token no es válido', async () => {
      mockPrismaService.passwordReset.findUnique.mockResolvedValue(null);
      await expect(service.resetPassword('invalidtoken', 'pass')).rejects.toThrow(BadRequestException);
    });

    it('Generar una excepción BadRequestException si el token expiro', async () => {
      const reset = { id: 1, token: 'abc123', userId: 1, expiresAt: new Date(Date.now() - 1000) };
      mockPrismaService.passwordReset.findUnique.mockResolvedValue(reset);
      await expect(service.resetPassword('abc123', 'pass')).rejects.toThrow(BadRequestException);
    });
  });
});
