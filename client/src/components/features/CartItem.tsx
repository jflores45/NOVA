import type { CartLine } from "../../types/Cart";

type CartItemProps = {
  cart: CartLine;
  onIncrease: () => void;
  onDecrease: () => void;
};

function CartItem({ cart, onDecrease, onIncrease }: CartItemProps) {
  const { variant } = cart;

  return (
    <div >
      <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
        <img
          src={variant.product.images[0]?.url}
          alt={variant.product.name}
          width="150"
          height="200"
          style={{ objectFit: "cover" }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            flex: 1,
          }}
        >
          <h3 style={{ margin: 0 }}>{variant.product.name}</h3>
          <p style={{ margin: 0 }}>color: {variant.color}</p>
          <p style={{ margin: 0 }}>size: {variant.size.toUpperCase()}</p>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginRight:"20px" }}>
            <button onClick={onDecrease}>-</button>
            <span>{cart.quantity}</span>
            <button
              onClick={onIncrease}
              disabled={cart.quantity >= variant.stock}
            >
              +
            </button>
          </div>
        </div>

        <button style={{ alignSelf: "center" }}>REMOVE</button>
      </div>
      <hr />
    </div>
  );
}

export default CartItem;