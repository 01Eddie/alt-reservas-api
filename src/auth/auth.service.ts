import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { MailerService } from 'src/mailer/mailer.service';
import { addMinutes, isBefore } from 'date-fns';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private mailer: MailerService,
      ) {}
    
      async register(data: { name: string; email: string; password: string }) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await this.prisma.user.create({
          data: { ...data, password: hashedPassword },
        });
        return { message: 'Usuario registrado exitosamente!', userId: user.id };
      }
    
      async login(email: string, password: string) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) throw new UnauthorizedException('Credenciales inválidas');
    
        const passwordValid = await bcrypt.compare(password, user.password);
        if (!passwordValid) throw new UnauthorizedException('Credenciales inválidas');
    
        const payload = { sub: user.id, email: user.email };
        const token = await this.jwtService.signAsync(payload);
    
        return { access_token: token };
      }

      async requestPasswordReset(email: string) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) throw new NotFoundException('Usuario no encontrado');
    
        const token = Math.random().toString(36).substring(2);
        const expiresAt = addMinutes(new Date(), 15);
    
        await this.prisma.passwordReset.create({
          data: { token, userId: user.id, expiresAt },
        });
    
        await this.mailer.sendPasswordReset(email, token);
        return { message: 'Correo de recuperación enviado, revisar su bandeja de entrada para recuperar su contrasena' };
      }
    
      async resetPassword(token: string, newPassword: string) {
        const reset = await this.prisma.passwordReset.findUnique({ where: { token } });
        if (!reset) throw new BadRequestException('Token inválido');
    
        if (isBefore(reset.expiresAt, new Date())) {
          throw new BadRequestException('Token expirado');
        }
    
        const hashed = await bcrypt.hash(newPassword, 10);
    
        await this.prisma.user.update({
          where: { id: reset.userId },
          data: { password: hashed },
        });
    
        // eliminar token para que no se use dos veces
        await this.prisma.passwordReset.delete({ where: { id: reset.id } });
    
        return { message: 'Contraseña actualizada correctamente' };
      }
}
