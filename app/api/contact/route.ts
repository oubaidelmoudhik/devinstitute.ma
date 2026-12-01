import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, website_hp } = body;

    // Honeypot check: If the hidden honeypot is filled out, quietly succeed without sending
    if (website_hp) {
      return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    }

    // Input validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Sanitize and constrain length to prevent payload abuse & HTML injection
    const safeName = escapeHtml(name.trim().slice(0, 100));
    const safeEmail = escapeHtml(email.trim().slice(0, 150));
    const safePhone = phone ? escapeHtml(String(phone).trim().slice(0, 50)) : 'N/A';
    const safeSubject = subject ? escapeHtml(String(subject).trim().slice(0, 200)) : 'No Subject';
    const safeMessage = escapeHtml(message.trim().slice(0, 5000));

    // Create a transporter using environment variables
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'devinstitute.ma@gmail.com',
      replyTo: safeEmail,
      subject: `New Contact Form Submission: ${safeSubject}`,
      text: `
        Name: ${safeName}
        Email: ${safeEmail}
        Phone: ${safePhone}
        Subject: ${safeSubject}
        
        Message:
        ${safeMessage}
      `,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <br/>
        <p><strong>Message:</strong></p>
        <p>${safeMessage.replace(/\n/g, '<br/>')}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
