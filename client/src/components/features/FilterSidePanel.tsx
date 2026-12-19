import { useState} from "react";

type FilterSidePanelProps = {
  group: string | null;
  setGroup: (v: string | null) => void;
  colors: string[];
  setColors: (v: string[]) => void;
  sizes: string[];
  setSizes: (v: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (v: [number, number]) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
  gender: string;
};

function toggle(list: string[], value: string) {
  return list.includes(value)
    ? list.filter((v) => v !== value)
    : [...list, value];
}

const sectionTitle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 500,
  letterSpacing: "1.2px",
  margin: "0 0 18px 0",
};

function FilterSidePanel({
  group,
  setGroup,
  colors,
  setColors,
  sizes,
  setSizes,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  gender
}: FilterSidePanelProps) {
  const [filter, setFilter] = useState(false);

  return (
    <div style={{margin:"80px 80px 0px 80px"}}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", margin: "30px auto 30px",}}>
        <div>
          <h3 style={{ margin: "0 0 16px" }}>{gender} COLLECTION: Ready-to-Wear</h3>

          <div style={{ display: "flex", gap: "24px" }}>
            {["Tops", "Bottoms", "Accessories", "Shoes"].map((g) => (
              <button
                key={g}
                onClick={() => setGroup(group === g ? null : g)}
                style={{
                  border: "none",
                  borderBottom: group === g ? "1px solid black" : "1px solid transparent",
                  background: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  padding: "8px 4px",
                  opacity: group === g ? 1 : 0.55,
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <button
            onClick={() => setFilter((prev) => !prev)}
            style={{
              fontSize: "13px",
              backgroundColor: "black",
              cursor: "pointer",
              border: "none",
              borderRadius: "3px",
              color: "white",
              padding: "11px 22px",
            }}
          >
            Filter
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              fontSize: "13px",
              backgroundColor: "black",
              cursor: "pointer",
              border: "none",
              borderRadius: "3px",
              color: "white",
              padding: "11px 22px",
              width: "105px",
              boxSizing: "border-box",
            }}
          >
            <option value="featured">Sort By</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {!filter ? null : (
        <>
          {/* Background overlay */}
          <div
            onClick={() => setFilter(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.25)",
              zIndex: 1000,
            }}
          />

          {/* Filter drawer */}
          <aside
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              width: "380px",
              maxWidth: "90vw",
              height: "100vh",
              background: "#fff",
              zIndex: 1001,
              padding: "35px 30px",
              boxSizing: "border-box",
              boxShadow: "-5px 0 25px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: "25px",
                borderBottom: "1px solid #e5e5e5",
              }}
            >
              <h3 style={{ fontWeight: 400, fontSize: "20px", margin: 0 }}>
                FILTER & SORT
              </h3>

              <button
                onClick={() => setFilter(false)}
                style={{
                  border: "none",
                  background: "none",
                  fontSize: "24px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            {/* Filter sections */}
            <div style={{ flex: 1, paddingTop: "28px" }}>

              {/* Color */}
              <section style={{ marginBottom: "35px" }}>
                <h4 style={sectionTitle}>COLOR</h4>

                <div style={{ display: "flex", gap: "15px" }}>
                  {["red", "pink", "yellow", "white"].map((c) => (
                    <button
                      key={c}
                      title={c}
                      aria-label={`Filter by ${c}`}
                      aria-pressed={colors.includes(c)}
                      onClick={() => setColors(toggle(colors, c))}
                      style={{
                        backgroundColor: c,
                        border: colors.includes(c)
                          ? "2px solid #171717"
                          : "1px solid #ddd",
                        borderRadius: "50%",
                        width: "30px",
                        height: "30px",
                        cursor: "pointer",
                        outline: "none",
                      }}
                    />
                  ))}
                </div>
              </section>

              {/* Size */}
              <section style={{ marginBottom: "35px" }}>
                <h4 style={sectionTitle}>SIZE</h4>

                <div style={{ display: "flex", gap: "10px" }}>
                  {["XS", "S", "M", "L", "XL"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSizes(toggle(sizes, s))}
                      aria-pressed={sizes.includes(s)}
                      style={{
                        width: "42px",
                        height: "42px",
                        border: sizes.includes(s)
                          ? "1px solid #171717"
                          : "1px solid #ddd",
                        background: sizes.includes(s) ? "#171717" : "#fff",
                        color: sizes.includes(s) ? "#fff" : "#171717",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </section>

              {/* Price */}
              <section style={{ marginBottom: "35px" }}>
                <h4 style={sectionTitle}>PRICE</h4>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  <span>$0</span>
                  <span>Up to ${priceRange[1]}</span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={1000}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                  style={{ width: "100%", accentColor: "#171717" }}
                />
              </section>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                paddingTop: "20px",
                borderTop: "1px solid #e5e5e5",
              }}
            >
              <button
                onClick={() => {
                  setColors([]);
                  setSizes([]);
                  setPriceRange([0, 1000]);
                }}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: "#fff",
                  border: "1px solid #171717",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                CLEAR ALL
              </button>

              <button
                onClick={() => setFilter(false)}
                style={{
                  flex: 1,
                  padding: "14px",
                  background: "#171717",
                  color: "#fff",
                  border: "1px solid #171717",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                VIEW RESULTS
              </button>
            </div>
          </aside>
        </>
      )}


    </div>
  );
}

export default FilterSidePanel;
