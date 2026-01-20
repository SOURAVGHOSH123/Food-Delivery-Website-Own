import mongoose from 'mongoose'
import { Schema, model } from 'mongoose'

const userSchema = new Schema({
   fullname: {
      type: String,
      required: true
   },
   email: {
      type: String,
      required: true,
      unique: true,
      validate: {
         validator: function (value) {
            return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value);
         },
         message: "Invalid email format"
      }
   },
   password: {
      type: String,
   },
   mobile: {
      type: String,
      required: true
   },
   role: {
      type: String,
      enum: ["user", "owner", "deliveryBoy"],
      required: true
   },
   resetOtp: {
      type: String
   },
   isOtpVarify: {
      type: Boolean,
      default: false
   },
   otpExpires: {
      type: Date
   }
}, { timestamps: true })

const User = new model("User", userSchema)

export default User