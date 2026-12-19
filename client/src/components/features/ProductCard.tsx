import { Link } from "react-router-dom";
import type { Product } from "../../types/Product";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div style={{ textAlign: "left", height: "400px", padding:"0 10px" }}>
        <div style={{ position: "relative", width: "100", height: "350px" }}>
          <img
            src={product.images[0]?.url}
            alt={product.name}
            width="100%"
            height="350"
            style={{ objectFit: "cover" }}
          />

          {/* <button
            style={{
              position: "absolute",
              bottom: "20px",
              right: "10px",
              background: "none",
              border: "none",
            }}
          >
            <img src="/images/Add.png" alt="Add" style={{ height: "25px" }} />
          </button> */}
        </div>

        <div style={{ display: "flex", flexDirection: "row", justifyContent:"space-between", gap:"10px" }}>
          <p>{product.name}</p>
          <p>${product.price}</p>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
