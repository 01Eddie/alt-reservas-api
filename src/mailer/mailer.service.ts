import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private transporter;

  constructor() {
      this.transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: process.env.MAIL_USER,
          pass: process.env.MAIL_PASS,
        },
      });
    }

    async sendPasswordReset(email: string, token: string) {
      const resetUrl = `${process.env.FRONTEND_URL}/change-password?token=${token}`;
      await this.transporter.sendMail({
        from: '"Soporte" <eddie@eddieHG.com>',
        to: email,
        subject: 'Recuperación de contraseña',
        html: `
          <p>Has solicitado recuperar tu contraseña.</p>
          <p>Haz click en el siguiente enlace para restablecerla:</p>
          <a href="${resetUrl}">${resetUrl}</a>
          <p>Este enlace expira en 15 minutos.</p>
        `,
      });
    }
}
