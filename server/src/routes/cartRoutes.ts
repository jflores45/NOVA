import { Router } from "express";

import {
  getCart,
  getItem,
  addItems,
  updateItem,
  deletedItem
} from "../controllers/cart.controller";

const router = Router();

router.get("/", getCart);

router.get("/items", getItem);

router.post("/items", addItems);

router.patch("/items/:id", updateItem);

router.delete("/items/:id", deletedItem);

export default router;