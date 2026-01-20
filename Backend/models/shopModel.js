import mongoose from 'mongoose'
import { Schema, model } from 'mongoose'

const shopSchema = new Schema({
   name: {
      type: String,
      required: true
   },
   image: {
      type: String,
      required: true
   },
   owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
   },
   state: {
      type: String,
      required: true
   },
   city: {
      type: String,
      required: true
   },
   address: {
      type: String,
      required: true
   },
   items: [
      {
         type: Schema.Types.ObjectId,
         ref: "Item"
      }
   ]
}, { timestamps: true })

const Shop = new model("Shop", shopSchema)

export default Shop