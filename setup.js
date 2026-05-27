#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const apiDir = path.join(__dirname, 'pages', 'api');
const filePath = path.join(apiDir, 'book-appointment.js');

const code = `import twilio from 'twilio';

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
    const confirmationNumber = \`APT\${Date.now().toString().slice(-6)}\`;
    
    const appointmentDate = new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const smsMessage = \`Hi \${name},\\n\\nYour appointment is confirmed!\\n\\nDetails:\\n- Date: \${appointmentDate}\\n- Treatment: \${treatment}\\n- Confirmation #: \${confirmationNumber}\\n\\nClinic Contact: Dr. Ragesh Dental\\nFor changes, please call us.\\n\\nThank you!\`;

    await client.messages.create({
      body: smsMessage,
      from: fromNumber,
      to: phone.startsWith('+') ? phone : \`+91\${phone.replace(/\\D/g, '')}\`
    });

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
}`;

// Create directory if it doesn't exist
if (!fs.existsSync(apiDir)) {
  fs.mkdirSync(apiDir, { recursive: true });
  console.log('✓ Created pages/api directory');
}

// Create the file
fs.writeFileSync(filePath, code, 'utf8');
console.log('✓ Created pages/api/book-appointment.js');

// Check dependencies
const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

if (!packageJson.dependencies.twilio) {
  packageJson.dependencies.twilio = '^4.10.0';
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2), 'utf8');
  console.log('✓ Added twilio to package.json');
  console.log('\n📦 Run: npm install');
} else {
  console.log('✓ twilio already in package.json');
}

console.log('\n✅ API setup complete!');
console.log('\nNext steps:');
console.log('1. npm install');
console.log('2. npm run dev');
