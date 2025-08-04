const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows requests from your frontend
app.use(bodyParser.json()); // Parses incoming JSON data

// POST route to handle form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;

    // --- IMPORTANT: CONFIGURE YOUR EMAIL TRANSPORTER ---
    // You need to use an email service (like Gmail, Outlook, etc.)
    // For Gmail, you'll need to create an "App Password".
    const transporter = nodemailer.createTransport({
        service: 'gmail', // Or your email provider
        auth: {
            user: process.env.SENDER_EMAIL, // **REPLACE THIS** with your email address
            pass: process.env.SENDER_PASS    // **REPLACE THIS** with your app password
        }
    });

    // Email content
    const mailOptions = {
        from: `"${name}" <${email}>`, // Sender's name and email
        to: process.env.RECIPIENT_EMAIL, // **REPLACE THIS** with your mama's actual email
        subject: `New Website Contact from ${name}`,
        html: `
            <h1>New Contact Form Submission</h1>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <hr>
            <h2>Message:</h2>
            <p>${message}</p>
        `
    };

    // Send the email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error('Error sending email:', error);
            return res.status(500).json({ status: 'Error', message: 'Failed to send message.' });
        }
        console.log('Email sent:', info.response);
        res.status(200).json({ status: 'Success', message: 'Message sent successfully!' });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
});