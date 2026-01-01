import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Tous les champs sont obligatoires' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Adresse email invalide' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Send email using Nodemailer, Resend, or other service
    // 2. Save to database
    // 3. Send notification
    
    // For now, simulate API response
    console.log('📨 Nouveau message de contact:');
    console.log('👤 Nom:', name);
    console.log('📧 Email:', email);
    console.log('📝 Sujet:', subject);
    console.log('💬 Message:', message);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json(
      { 
        success: true, 
        message: 'Message envoyé avec succès! Je vous répondrai dans les plus brefs délais.',
        data: {
          name,
          email,
          subject,
          message,
          receivedAt: new Date().toISOString()
        }
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('❌ Erreur API contact:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { 
      message: 'API Contact - Utilisez POST pour envoyer un message',
      endpoints: {
        POST: '/api/contact',
        body: {
          name: 'string',
          email: 'string',
          subject: 'string',
          message: 'string'
        }
      }
    },
    { status: 200 }
  );
}