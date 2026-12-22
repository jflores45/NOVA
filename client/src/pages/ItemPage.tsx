import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import type { Product } from "../types/Product";
import { getGuestId } from "../utils/guestId";

const SIZE_ORDER = ["xs", "s", "m", "l", "xl"];

function ItemPage() {
  const { id } = useParams();
  const [item, setItem] = useState<Product | null>(null);
  const [itemImage, setItemImage] = useState<string | null>(null);
  const [SelectSize, setSelectedSize] = useState<string | null>(null);
  // const [color, setColor] = useState<string | null>(null);
  // const [size, setSize] = useState<string | null>(null);
  const [status, setStatus] = useState< "loading" | "ready" | "notfound" | "error">("loading");
  const [cartError, setCartError] = useState<string | null>(null);
  // const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    async function loadItem() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`);

        if (res.status === 404) {
          setStatus("notfound");
          return;
        }
        if (!res.ok) throw new Error("Request failed");

        const data: Product = await res.json();
        setItem(data);
        setStatus("ready");

      } catch {
        setStatus("error");
      }
    }

    loadItem();
  }, [id]);

  async function handleAddCart(variantId: number, quantity = 1) {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/cart/items`, {
         method: "POST",
         headers: { "Content-Type": "application/json", "x-guest-id": getGuestId()},
         body: JSON.stringify({ variantId, quantity }),
       });

        if (res.status === 404) {
         setStatus("notfound");
         return;
       }
       if (!res.ok) {
        const body = await res.text();
        console.log(res.status, body);
        throw new Error("Request failed");
      }

    } catch (error) {
        setCartError("Couldn't add to cart. Please try again.");
     }
 }

  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p>Something went wrong. Please try again.</p>;
  if (status === "notfound" || !item) return <h2>Item not found</h2>;

  const selected = item.variants.find((v) => v.size === SelectSize);

  return (
    <div
      style={{
        color: "black",
        padding: "100px 40px 40px",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "40px",
          alignItems: "flex-start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {item.images.map((image) => (
            <img
              key={image.id}
              src={image.url}
              alt={item.name}
              height="100"
              width="100"
              onClick={() => setItemImage(image.url)}
              style={{
                objectFit: "cover",
                cursor: "pointer",
              }}
            />
          ))}
        </div>

        <div>
          {(itemImage ?? item.images[0]?.url) && (
            <img
              src={itemImage ?? item.images[0]?.url}
              alt={item.name}
              style={{
                width: "min(45vw, 600px)",
                height: "600px",
                objectFit:"cover",
              }}
            />
          )}
        </div>

        <div style={{ flex: 1, paddingLeft: "20px" }}>

          <div style={{display:"flex", justifyContent:"space-between"}}>
            <h1>{item.name}</h1>
            <button>save</button>
            {/* <img src="/images/Heart.png" alt="Save" /> */}
          </div>

          <p>${item.price}</p>

          {SIZE_ORDER.map((size) => (
            <button key={size} type="button" onClick={() => setSelectedSize(size)}>
              {size}
            </button>
          ))}
          
          <p>{item.description}</p>

            <button
              type="button"
              disabled={!selected || selected.stock === 0}
              onClick={() => selected && handleAddCart(selected.id, 1)}
            >
              {!selected
                ? "SELECT A SIZE"
                : selected.stock === 0
                  ? "SOLD OUT"
                  : "ADD TO CART"}
            </button>

            {cartError && <p>{cartError}</p>}

        </div>
      </div>
    </div>
  );
}

export default ItemPage;
