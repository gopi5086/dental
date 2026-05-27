@echo off
REM Create API directory
if not exist pages\api mkdir pages\api

REM Create book-appointment.js file
(
echo import twilio from 'twilio';
echo.
echo const accountSid = process.env.TWILIO_ACCOUNT_SID;
echo const authToken = process.env.TWILIO_AUTH_TOKEN;
echo const fromNumber = process.env.TWILIO_FROM_NUMBER;
echo.
echo const client = twilio(accountSid, authToken);
echo.
echo export default async function handler(req, res) {
echo   if (req.method !== 'POST') {
echo     return res.status(405).json({ error: 'Method not allowed' });
echo   }
echo.
echo   const { name, phone, email, treatment, date, message } = req.body;
echo.
echo   if (!name ^|^| !phone ^|^| !treatment ^|^| !date) {
echo     return res.status(400).json({ error: 'Missing required fields' });
echo   }
echo.
echo   try {
echo     const confirmationNumber = `APT${Date.now().toString().slice(-6)}`;
echo     
echo     const appointmentDate = new Date(date).toLocaleDateString('en-IN', {
echo       year: 'numeric',
echo       month: 'long',
echo       day: 'numeric'
echo     });
echo.
echo     const smsMessage = `Hi ${name},\n\nYour appointment is confirmed!\n\nDetails:\n- Date: ${appointmentDate}\n- Treatment: ${treatment}\n- Confirmation #: ${confirmationNumber}\n\nClinic Contact: Dr. Ragesh Dental\n\nThank you!`;
echo.
echo     await client.messages.create({
echo       body: smsMessage,
echo       from: fromNumber,
echo       to: phone.startsWith('+') ? phone : `+91${phone.replace(/\D/g, '')}`
echo     });
echo.
echo     res.status(200).json({
echo       success: true,
echo       message: 'Appointment booked successfully!',
echo       confirmationNumber
echo     });
echo.
echo   } catch (error) {
echo     console.error('Error booking appointment:', error);
echo     res.status(500).json({
echo       success: false,
echo       error: 'Failed to book appointment. Please try again.'
echo     });
echo   }
echo }
) > pages\api\book-appointment.js

echo API setup complete!
echo.
echo Next steps:
echo 1. Run: npm install
echo 2. Run: npm run dev
