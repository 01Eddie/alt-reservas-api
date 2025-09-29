import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    register: jest.fn(),
    login: jest.fn(),
    requestPasswordReset: jest.fn(),
    resetPassword: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    })
    .overrideGuard(AuthGuard('jwt'))
    .useValue({ canActivate: jest.fn(() => true) })
    .compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('Llama a authService.register', async () => {
      const dto = { name: 'Eddie', email: 'eddie@test.com', password: '123456' };
      mockAuthService.register.mockResolvedValue({ message: 'Usuario registrado exitosamente!', userId: 1 });

      const result = await controller.register(dto);

      expect(result).toEqual({ message: 'Usuario registrado exitosamente!', userId: 1 });
      expect(mockAuthService.register).toHaveBeenCalledWith(dto);
    });
  });

  describe('login', () => {
    it('Llama authService.login con email y password', async () => {
      const dto = { email: 'eddie@test.com', password: '123456' };
      mockAuthService.login.mockResolvedValue({ access_token: 'token123' });

      const result = await controller.login(dto);

      expect(result).toEqual({ access_token: 'token123' });
      expect(mockAuthService.login).toHaveBeenCalledWith(dto.email, dto.password);
    });
  });

  describe('forgotPassword', () => {
    it('Llama a authService.requestPasswordReset', async () => {
      const email = 'eddie@test.com';
      mockAuthService.requestPasswordReset.mockResolvedValue({ message: 'Correo enviado' });

      const result = await controller.forgotPassword(email);

      expect(result).toEqual({ message: 'Correo enviado' });
      expect(mockAuthService.requestPasswordReset).toHaveBeenCalledWith(email);
    });
  });

  describe('resetPassword', () => {
    it('Llama a authService.resetPassword', async () => {
      const token = 'abc123';
      const newPassword = 'newpass';
      mockAuthService.resetPassword.mockResolvedValue({ message: 'Contraseña actualizada' });

      const result = await controller.resetPassword(token, newPassword);

      expect(result).toEqual({ message: 'Contraseña actualizada' });
      expect(mockAuthService.resetPassword).toHaveBeenCalledWith(token, newPassword);
    });
  });

  describe('getMe', () => {
    it('Retornar el user object', () => {
      const user = { id: 1, name: 'Eddie' };
      const result = controller.getMe(user);

      expect(result).toEqual(user);
    });
  });
});
