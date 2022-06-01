import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as ejs from 'ejs';
import * as path from 'path';
@Injectable()
export class NotificationsService {
  private transport: any;
  constructor() {
    this.transport = nodemailer.createTransport({
      host: 'smtp.mailtrap.io',
      port: 2525,
      secure: false, // true for 465, false for other ports
      auth: {
        user: '2308754cba525a', // generated ethereal user
        pass: 'd8ffc29b3ce0b7', // generated ethereal password
      },
    });
  }

  async sendMail(
    to: string,
    subject: string,
    template: string,
    data: any = [],
  ) {
    //do not wait to send email
    const templ = await ejs.renderFile(
      path.join(__dirname, `./templates/${template}.ejs`),
      data,
    );
    //console.log('html email data: ', templ);
    this.transport.sendMail({
      to,
      from: 'example@example.com',
      subject,
      html: templ,
    });
    return true;
  }
}
