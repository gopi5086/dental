#!/bin/bash
# Bootstrap script to create API directory and files

mkdir -p pages/api

cat > pages/api/book-appointment.js << 'EOF'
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

  // Validate required fields
  if (!name || !phone || !treatment || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Generate confirmation number
    const confirmationNumber = `APT${Date.now().toString().slice(-6)}`;
    
    // Format appointment date for display
    const appointmentDate = new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Create SMS message
    const smsMessage = `Hi ${name},\n\nYour appointment is confirmed!\n\nDetails:\n- Date: ${appointmentDate}\n- Treatment: ${treatment}\n- Confirmation #: ${confirmationNumber}\n\nClinic Contact: Dr. Ragesh Dental\nFor changes, please call us.\n\nThank you!`;

    // Send SMS
    await client.messages.create({
      body: smsMessage,
      from: fromNumber,
      to: phone.startsWith('+') ? phone : `+91${phone.replace(/\D/g, '')}`
    });

    // Return success response
    res.status(200).json({
      success: true,
      message: 'Appointment booked successfully!',
      confirmationNumber
    });

  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to book appointment. Please try again.'
    });
  }
}
EOF

echo "API setup complete!"
