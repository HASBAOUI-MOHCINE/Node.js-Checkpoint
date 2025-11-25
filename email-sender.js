const nodemailer = require('nodemailer');

// Create a transporter object using the default SMTP transport
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com', // Replace with your email
    pass: 'your-password'         // Replace with your password or app-specific password
  }
});

const mailOptions = {
  from: 'your-email@gmail.com',   // Replace with your email
  to: 'your-email@gmail.com',     // Replace with the recipient's email (yourself)
  subject: 'Sending Email using Node.js',
  text: 'That was easy!'
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
