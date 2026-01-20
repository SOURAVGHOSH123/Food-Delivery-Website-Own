import express from 'express'
import isAuth from '../middleware/isAuth.js';
import { upload } from '../middleware/multer.js';
import { createEditShop, getMyShop, getShopByCity } from '../controller/shopController.js';

const shopRouter = express.Router();

// shopRouter.get('/create-edit', isAuth, upload, createEditShop)
shopRouter.post('/create-edit', isAuth, upload.single("image"), createEditShop)
shopRouter.get('/get-my', isAuth, getMyShop)
shopRouter.get('/get-shop-by-city/:city', isAuth, getShopByCity)

export default shopRouter