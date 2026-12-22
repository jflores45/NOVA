import type { CartLine } from "../../types/Cart";
import CartItem from "./CartItem";
import CartSummary from "../features/CartSummary";
type CartGridProps = {
  carts: CartLine[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
};

function CartGrid({ carts, onIncrease, onDecrease }: CartGridProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 7fr) minmax(0, 3fr)",
        gap: "24px",
        alignItems: "start",
        marginTop: "80px",
        padding: "0px 40px"
      }}
    >
      <div>
        <h3>Shopping Cart ({carts.length})</h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {carts.map((c) => (
            <CartItem
              key={c.id}
              cart={c}
              onIncrease={() => onIncrease(c.id)}
              onDecrease={() => onDecrease(c.id)}
            />
          ))}
        </div>
      </div>

      <CartSummary />
    </div>
  );
}

export default CartGrid;
