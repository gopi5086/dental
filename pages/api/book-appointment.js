import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_FROM_NUMBER;

const client = twilio(accountSid, authToken);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, email, treatment, date, message } = req.body;

  if (!name || !phone || !treatment || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const confirmationNumber = `APT${Date.now().toString().slice(-6)}`;
    
    const appointmentDate = new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Format phone number properly
    let toNumber = phone;
    if (!toNumber.startsWith('+')) {
      toNumber = toNumber.replace(/\D/g, '');
      if (toNumber.length === 10) {
        toNumber = `+91${toNumber}`;
      } else if (!toNumber.startsWith('91')) {
        toNumber = `+91${toNumber}`;
      } else {
        toNumber = `+${toNumber}`;
      }
    }

    const smsMessage = `Hi ${name},\n\nYour appointment is confirmed!\n\nDetails:\n- Date: ${appointmentDate}\n- Treatment: ${treatment}\n- Confirmation #: ${confirmationNumber}\n\nClinic Contact: Dr. Ragesh Dental\nFor changes, call us.\n\nThank you!`;

    console.log('Sending SMS - To:', toNumber, 'From:', fromNumber);

    await client.messages.create({
      body: smsMessage,
      from: fromNumber,
      to: toNumber
    });

    res.status(200).json({
      success: true,
      message: 'Appointment booked successfully!',
      confirmationNumber
    });

  } catch (error) {
    console.error('Twilio Error Details:', {
      message: error.message,
      code: error.code,
      status: error.status
    });
    res.status(500).json({
      success: false,
      error: 'Failed to book appointment. Please try again.'
    });
  }
}