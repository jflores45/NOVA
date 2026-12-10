import type { Product } from "../../types/Product";
// import Dropdown from "../ui/DropDown";
import { useState } from "react";

type ProductCardProps = {
  products: Product[];
  onClose: () => void;
};

function EditorialSidePanel({ products, onClose }: ProductCardProps) {

  // const [size, setSize] = useState<string | null>(null);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "420px",
        maxWidth: "100vw",
        height: "100vh",
        boxSizing: "border-box",
        padding: "30px",
        // background: "rgba(246, 243, 239)",
        background: "white",
        color: "#05152a",
        zIndex: 1000,
        overflowY: "auto",
        boxShadow: "-5px 0 20px rgba(0, 0, 0, 0.15)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "black",
          color: "white",
          margin: "-30px -30px 24px",
          padding: "15px 30px",
          height: "3rem",
        }}
      >
        <h3 style={{fontSize: "24px", margin: 0}}>Shop the Look</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          style={{
            border: "none",
            background: "none",
            fontSize: "34px",
            fontWeight: "100",
            cursor: "pointer",
            color: "white"
          }}
        >
          ×
        </button>
      </div>

      {products.map((item) => (
        <div key={item.id} style={{ display: "flex", borderBottom: "1px solid #e5e5e5",  marginBottom: "24px",}}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              marginBottom: "24px",
              padding: "20px",
            }}
          >
            <img
              key={item.id}
              src={item.images[0]?.url}
              alt={item.name}
              width="150"
              height="180"
              style={{ objectFit: "fill" }}
            />
          </div>

           <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "12px",
                flex: 1,
                paddingTop: "5px",
              }}
            >
            <div>
              <p style={{ margin: 0, fontSize: "15px", fontWeight: 500 }}>
                {item.name}
              </p>

              <p style={{ margin: "6px 0 0", fontSize: "14px" }}>
                ${item.price}
              </p>
            </div>

            <select style={{ width: "60%", padding: "9px",}}>
              <option value="">Select size</option>
              <option value="small">S</option>
              <option value="medium">M</option>
              <option value="large">L</option>
            </select>

            <button style={{width: "90%", minHeight: "38px", backgroundColor:"black", border: "none", borderRadius: "2px", color: "white"}}type="button">Add to cart</button>

          </div>
        </div>
      ))}
    </div>
  );
}

export default EditorialSidePanel;
