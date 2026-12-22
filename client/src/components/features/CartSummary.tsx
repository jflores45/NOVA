function CartSummary() {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", border: "1px solid grey", borderRadius: "5px", padding:"40px", marginTop:"80px"}}>
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "small", }}>
                <p style={{ margin: 0 }}>Order Total:</p>
                <p style={{ margin: 0 }}>Estimate</p>
            </div>

            <h2 style={{ margin: 0 }}>$207</h2>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <p style={{ margin: 0 }}>Subtotal</p>
          <p style={{ margin: 0 }}>$185</p>
        </div>
  
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <p style={{ margin: 0 }}>Delivery</p>
          <p style={{ margin: 0 }}>$15</p>
        </div>
  
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <p style={{ margin: 0 }}>Tax</p>
          <p style={{ margin: 0 }}>$7</p>
        </div>
  
        <span>Promo code</span>
  
        <hr style={{ width: "100%" }} />
  
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
          }}
        >
          <p style={{ margin: 0 }}>Total</p>
          <p style={{ margin: 0 }}>$207</p>
        </div>
  
        <button style={{background:"black", color:"white", height:"40px", border:"none", borderRadius:"3px"}}>Checkout</button>
        <p style={{ margin: 0, textAlign: "center" }}>Encrypted checkout</p>
      </div>
    );
  }
  
  export default CartSummary;