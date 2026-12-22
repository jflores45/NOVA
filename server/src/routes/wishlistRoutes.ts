import { Router } from "express";

import {
  getWishList,
  addItems,
  deleteItem
} from "../controllers/wishList.controller";

const router = Router();

router.get("/wishlist", getWishList);

router.post("/cart/wishlist", addItems);

router.delete("/wishlist/:productId", deleteItem);

export default router;