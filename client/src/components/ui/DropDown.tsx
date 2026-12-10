// import { useState } from "react";

function Dropdown({}) {
//   const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="dropdown">
        {/* <select value={size} onChange={handleSize}> */}
        <select>
            <option value="">Size</option>
            <option value="small">S</option>
            <option value="medium">M</option>
            <option value="large">L</option>
        </select>

        <button style={{width: "150px", height: "35px"}}type="button">Add to cart</button>
    </div>
  );
}

export default Dropdown;