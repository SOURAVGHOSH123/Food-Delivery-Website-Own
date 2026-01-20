import User from "../models/userModel.js";
import bcrypt from 'bcryptjs'
import genToken from "../utils/token.js";
import { sendOtpMail } from "../utils/mail.js";

export const signUp = async (req, res) => {
   try {
      const { fullname, email, password, mobile, role } = req.body;
      let user = await User.findOne({ email })
      if (user) {
         return res.status(400).json({ message: "User Already Exist" })
      }
      if (password.length < 6) {
         return res.status(400).json({ message: "Length of Password must be grater then 6" })
      }
      if (mobile.length < 10) {
         return res.status(400).json({ message: "Mobile number have atleast 10 digits" })
      }

      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(password, salt);
      user = await User.create({
         fullname,
         password: hashPassword,
         email,
         mobile,
         role
      })

      const token = await genToken(user._id)
      res.cookie("token", token, {
         secure: false,
         sameSite: "strict",
         maxAge: 7 * 24 * 60 * 60 * 1000,
         httpOnly: true
      })

      return res.status(201).json(user)
   } catch (error) {
      return res.status(500).json({ message: `Signup Error ${error}` })
   }
}

export const signIn = async (req, res) => {
   try {
      const { email, password } = req.body;
      const user = await User.findOne({ email })
      if (!user) {
         return res.status(400).json({ message: "User Does not Exist" })
      }
      const isMatch = await bcrypt.compare(password, user.password)
      if (!isMatch) {
         return res.status(400).json({ message: "Incorrect Password" })
      }

      const token = await genToken(user._id);
      res.cookie("token", token, {
         secure: false,
         sameSite: "strict",
         maxAge: 7 * 24 * 60 * 60 * 1000,
         httpOnly: true
      })

      return res.status(200).json(user)
   } catch (error) {
      return res.status(500).json({ message: `Sign In error ${error}` })
   }
}

export const signOut = async (req, res) => {
   try {
      res.clearCookie('token')
      return res.status(200).json({ message: "Logout Successfully" })
   } catch (error) {
      return res.status(500).json({ message: `Log out error ${error}` })
   }
}

export const sendOtp = async (req, res) => {
   try {
      const { email } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
         return res.status(400).json({ message: "User doesn't exist" })
      }
      const otp = Math.floor(1000 + Math.random() * 9000).toString();
      user.resetOtp = otp
      user.otpExpires = Date.now() + 5 * 60 * 1000
      user.isOtpVarify = false
      await user.save()
      await sendOtpMail(email, otp)
      return res.status(200).json({ message: "OTP sent successfully" })
   } catch (error) {
      return res.status(500).json({ message: `Send Otp error ${error}` })
   }
}

export const varifyOtp = async (req, res) => {
   try {
      const { email, otp } = req.body;
      const user = await User.findOne({ email })
      if (!user || user.resetOtp != otp || user.otpExpires < Date.now()) {
         return res.status(400).json({ message: "Invalid/expired OTP" })
      }
      user.isOtpVarify = true;
      user.resetOtp = undefined;
      user.otpExpires = undefined;
      await user.save()
      return res.status(200).json({ message: "OTP verified successfully" })
   } catch (error) {
      return res.status(500).json({ message: `OTP Verify Error ${error}` })
   }
}

export const resetPassword = async (req, res) => {
   try {
      const { email, newPassword } = req.body;
      const user = await User.findOne({ email })
      if (!user || !user.isOtpVarify) {
         return res.status(400).json({ message: "OTP verification required" })
      }
      // if (newPassword !== confirmPassword) {
      //    return res.status(400).json({ message: "Passwords do not match" })
      // }
      const salt = await bcrypt.genSalt(10)
      const hashPassword = await bcrypt.hash(newPassword, salt)
      user.password = hashPassword
      user.isOtpVarify = false
      await user.save()
      return res.status(200).json({ message: "Password Reset Successful" })
   }
   catch (error) {
      return res.status(500).json({ message: `Reset Password Error ${error}` })
   }
}

export const googleAuth = async (req, res) => {
   try {
      const { fullname, email, mobile, role } = req.body;
      let user = await User.findOne({ email })
      if (!user) {
         user = await User.create({
            fullname, email, mobile, role
         })
      }
      const token = await genToken(user._id)
      res.cookie("token", token, {
         secure: false,
         sameSite: "strict",
         maxAge: 7 * 24 * 60 * 60 * 1000,
         httpOnly: true
      })

      return res.status(201).json(user)

   } catch (error) {
      return res.status(500).json({ message: `Google auth error ${error}` })
   }
}