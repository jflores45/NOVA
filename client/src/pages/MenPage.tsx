
import { useState } from "react";
import ProductGrid from "../components/features/ProductGrid";
import FilterSidePanel from "../components/features/FilterSidePanel";

function MenPage() {
  const [group, setGroup] = useState<string | null>(null);
  const [colors, setColors] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState("featured");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        marginBottom: "80px",
      }}
    >
      <FilterSidePanel
        group={group}
        setGroup={setGroup}
        colors={colors}
        setColors={setColors}
        sizes={sizes}
        setSizes={setSizes}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        sortBy={sortBy}
        setSortBy={setSortBy}
        gender={"MEN'S"}
      />

      <ProductGrid
        category="men"
        filters={{ group, colors, sizes, priceRange }}
        sortBy={sortBy}
      />
    </div>
  );
}

export default MenPage;
