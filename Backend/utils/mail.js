import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config()

const transporter = nodemailer.createTransport({
   service: 'gmail',
   port: 465,
   secure: true, // true for 465, false for other ports
   auth: {
      user: process.env.EMAIL,
      pass: process.env.PASS,
   },
});

export const sendOtpMail = async (to, otp) => {
   try {
      const info = await transporter.sendMail({
         from: process.env.EMAIL,
         to,
         subject: "Reset Password",
         html: `<p>Your OTP for reset password is <b>${otp}</b>. It will expires in 5 minutes. 
         <br /><br /> <h1>${otp}</h1> <br /></p>`
      });
      console.log('Email sent: ' + info.response);
   } catch (error) {
      console.error('Error sending email:', error);
      throw error; // Re-throw to be caught in controller
   }
}
