import type { Request, Response } from 'express';
import type { ContactInput } from '@shared/schemas';
import { Inquiry } from '../models/Inquiry';
import { sendInquiryEmail } from '../utils/mailer';

const THANKS = 'Thank you! Your message has been received and we will get back to you soon.';

export async function createInquiry(req: Request, res: Response) {
  const { website, ...data } = req.body as ContactInput;
  // Honeypot tripped: pretend success so bots learn nothing, store nothing.
  if (website) return void res.status(201).json({ success: true, message: THANKS });

  const inquiry = await Inquiry.create(data);
  sendInquiryEmail(inquiry.toObject()).catch((err) => console.error('Inquiry email failed:', err.message));
  res.status(201).json({ success: true, message: THANKS });
}
