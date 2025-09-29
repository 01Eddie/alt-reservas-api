import { MailerService } from './mailer.service';
import * as nodemailer from 'nodemailer';

jest.mock('nodemailer');

describe('MailerService', () => {
  let service: MailerService;
  let sendMailMock: jest.Mock;

  beforeEach(async () => {
    sendMailMock = jest.fn().mockResolvedValue(true);

    // Mock de createTransport
    (nodemailer.createTransport as jest.Mock).mockReturnValue({
      sendMail: sendMailMock,
    });

    service = new MailerService();
  });

  it('should send a password reset email', async () => {
    const email = 'test@example.com';
    const token = '123456';

    await service.sendPasswordReset(email, token);
    expect(sendMailMock).toHaveBeenCalledTimes(1);
    expect(sendMailMock).toHaveBeenCalledWith(
      expect.objectContaining({
        from: '"Soporte" <eddie@eddieHG.com>',
        to: email,
        subject: 'Recuperación de contraseña',
        html: expect.stringContaining(token),
      }),
    );
  });
});
