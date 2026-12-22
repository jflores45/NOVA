// GET    /api/cart
// GET   /api/cart/items
// POST   /api/cart/items
// PATCH  /api/cart/items/:id
// DELETE /api/cart/items/:id
import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export async function getCart(req: Request, res: Response) {
    try {
      const guestId = req.header("x-guest-id");
      if (!guestId) return res.status(400).json({ message: "Missing guest id" });
  
      const cart = await prisma.cart.findUnique({
        where: { guestId },
        select: {
          id: true,
          items: {
            select: {
              id: true,
              quantity: true,
              variant: {
                select: {
                  id: true,
                  size: true,
                  color: true,
                  stock: true,
                  product: {
                    select: {
                      id: true,
                      name: true,
                      price: true,
                      images: { take: 1, orderBy: { sortOrder: "asc" } },
                    },
                  },
                },
              },
            },
          },
        },
      });
  
      res.json(cart ?? { id: null, items: [] });
    } catch (error) {
      console.error("getCart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }

export async function getItem ( req: Request, res: Response ) {
}

export async function addItems ( req: Request, res: Response ) {
    try {
        const guestId = req.header("x-guest-id");
        if (!guestId) return res.status(400).json({ message: "Missing guest id" });

        const { variantId, quantity } = req.body;
        const cart = await prisma.cart.upsert({
            where: { guestId },
            update: {},
            create: { guestId },
          });
          
          const existing = await prisma.cartItem.findFirst({
            where: { cartId: cart.id, variantId: Number(variantId) },
          });
          
          const item = existing
            ? await prisma.cartItem.update({
                where: { id: existing.id },
                data: { quantity: existing.quantity + Number(quantity) },
              })
            : await prisma.cartItem.create({
                data: { cartId: cart.id, variantId: Number(variantId), quantity: Number(quantity) },
              });
          
          res.status(201).json(item);

    } catch (error) {
        res.status(500).json({
          message: "Server error",
        });
    }
}

export async function updateItem( req: Request, res: Response ) {
    // find cart
    //  update quantity and size
    try {
        const itemId = Number(req.params.id);
        const { quantity, size } = req.body;

        // validate data before inputting
        const existingItem = await prisma.cartItem.findUnique({
            where: {
                id: itemId,
            },
        });

        if(!existingItem) {
            return res.status(404).json({
                message: "Cart not found",
            });
        }

        const updateItem = await prisma.cartItem.update({
            where: {
                id: itemId,
            },
            data: {
                quantity,
                size,
              },
        });

        res.json(updateItem);

    } catch (error) {
        res.status(500).json({
          message: "Server error",
        });
    }
}


export async function deletedItem( req: Request, res: Response ) {


}