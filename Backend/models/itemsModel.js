import mongoose from "mongoose";
import { Schema, model } from 'mongoose'

const itemsSchema = new Schema({
   name: {
      type: String,
      required: true
   },
   image: {
      type: String,
      required: true
   },
   shop: {
      type: Schema.Types.ObjectId,
      ref: "Shop",
   },
   categories: {
      type: String,
      enum: [
         "Snacks",
         "Main Corse",
         "Deserts",
         "Pizza",
         "Burger",
         "Sandwich",
         "South Indians",
         "North Indians",
         "Chinese",
         "Fast Foods",
         "Cake",
         "others",
      ],
      required: true
   },
   price: {
      type: Number,
      min: 0,
      require: true
   },
   foodType: {
      type: String,
      enum: ["veg", "non veg"],
      required: true
   },
   rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 }
   }
}, { timestamps: true })

const Item = new model("Item", itemsSchema)
export default Item