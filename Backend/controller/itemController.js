import Item from "../models/itemsModel.js";
import Shop from "../models/shopModel.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const addItem = async (req, res) => {
   try {
      const { name, categories, price, foodType } = req.body;
      let image;
      if (req.file) {
         image = await uploadOnCloudinary(req.file.path);
      }
      const shop = await Shop.findOne({ owner: req.userId })
      if (!shop) {
         return res.status(400).json({ message: "Shop not found" })
      }
      const item = await Item.create({
         name, categories, price, image, foodType, shop: shop._id
      })
      shop.items.push(item._id)
      await shop.save()
      await shop.populate("owner")
      await shop.populate({
         path: "items",
         options: { sort: { updatedAt: -1 } }
      })
      return res.status(201).json(shop)
   } catch (error) {
      return res.status(500).json({ message: `Add Item error ${error}` })
   }
}

export const editItem = async (req, res) => {
   try {
      const itemId = req.params.itemId;
      const { name, categories, price, foodType } = req.body;
      let image;
      if (req.file) {
         image = await uploadOnCloudinary(req.file.path);
      }
      const item = await Item.findByIdAndUpdate(itemId, {
         name, categories, price, image, foodType
      }, { new: true })
      if (!item) {
         return res.status(400).json({ message: "Item not found" })
      }
      const shop = await Shop.findOne({ owner: req.userId }).populate({
         path: "items",
         options: { sort: { updatedAt: -1 } }
      })
      return res.status(201).json(shop)
   } catch (error) {
      return res.status(500).json({ message: `Edit Item error ${error}` })
   }
}

export const getItemById = async (req, res) => {
   try {
      const itemId = req.params.itemId;
      const item = await Item.findById(itemId);
      if (!item) {
         return res.status(400).json({ message: "Item not found" })
      }
      return res.status(201).json(item)
   } catch (error) {
      return res.status(500).json({ message: `Get Item error ${error}` })
   }
}

export const deleteItemById = async (req, res) => {
   try {
      const itemId = req.params.itemId;
      const item = await Item.findByIdAndDelete(itemId)
      if (!item) {
         return res.status(400).json({ message: `Item not found` })
      }
      const shop = await Shop.findOne({ owner: req.userId })
      shop.items = shop.items.filter(e => e !== item._id)
      await shop.save()
      await shop.populate({
         path: "items",
         options: { sort: { updatedAt: -1 } }
      })
      return res.status(201).json(shop)
   } catch (error) {
      return res.status(500).json({ message: `Delete Item error ${error}` })
   }
}

export const getItemByCity = async (req, res) => {
   try {
      const { city } = req.params;
      if (!city) {
         return res.status(400).json({ message: "City is required" })
      }
      const shops = await Shop.find({
         city: { $regex: new RegExp(`^${city}$`, "i") }
      }).populate("items")
      if (!shops) {
         return res.status(400).json({ message: `SHOP NOT FOUND` })
      }
      const shopIds = await shops.map((shop) => shop._id);

      const items = await Item.find({ shop: { $in: shopIds } })
      return res.status(200).json(items)

   } catch (error) {
      return res.status(500).json({ message: `Get Item By City error ${error}` })
   }
}