import { useState, useEffect } from "react";
import type { TrendSlide } from "../../types/Trend";
import ExpandCarousel from "./ExpandCarousel";

type CarouselProps = {
  slides: TrendSlide[];
  color: string;
  description: string;
  interval?: number;
};

const pairings: Record<string, { name: string; hex: string }> = {
  "tomato-red": { name: "Tomato red", hex: "#d00c23" },
  "powder-pink": { name: "Powder pink", hex: "#f0cec0" },
  "butter-yellow": { name: "Butter yellow", hex: "#faf7d9" },
  "mocha-mousse": { name: "Mocha mousse", hex: "#56433a" },
  "lime-green": { name: "Lime green", hex: "#aaad2b" },
  "baby-blue": {name: "Baby blue", hex: "#8fa3b8"},
  "sage": {name: "Sage", hex:"#a8b272"},
  cream: { name: "Cream", hex: "#f3ece0" },
  plum: {name: "plum", hex: "#561c4e"},
  fuscha: {name:"fuscha", hex: "#ff9baf"},
  white: { name: "White", hex: "#ffffff" },
  grey: { name: "grey", hex: "#696266" },
  charcoal: { name: "Charcoal", hex: "#2b2b2b" },
};

const fabrics: Record<string, { name: string; image: string }>= {
  wool: {
    name: "Wool",
    image: "/images/fabrics/wool.png",
  },
  dark_denim: {
    name: "Dark Denim",
    image: "/images/fabrics/dark-denim.png",
  },
  medium_denim: {
    name: "Medium Denim",
    image: "/images/fabrics/medium-denim.png",
  },
  light_denim: {
    name: "light Denim",
    image: "/images/fabrics/light-denim.png",
  },
  silk: {
    name: "Silk",
    image: "/images/fabrics/silk.jpg",
  },
  cashmere: {
    name: "Cashmere",
    image: "/images/fabrics/cashmere.jpg",
  },
  suede: {
    name: "Suede",
    image: "/images/fabrics/suede.jpg",
  },
  satin: {
    name: "Satin",
    image: "/images/fabrics/satin.jpg",
  },
  silver: {
    name: "Silver",
    image: "/images/fabrics/silver.png"
  },
  gold: {
    name: "Gold",
    image: "/images/fabrics/gold.png"
  }
};
const palette: Record<string, string[]> = {
  "tomato-red": ["charcoal", "mocha-mousse", "cream", "powder-pink", "fuscha", "plum"],
  "powder-pink": ["charcoal", "grey", "mocha-mousse", "cream", "butter-yellow", "tomato-red"],
  "butter-yellow": ["charcoal", "mocha-mousse", "cream", "baby-blue", "sage", "lime-green"],
  "mocha-mousse": ["tomato-red", "butter-yellow", "lime-green", "cream", "powder-pink", "baby-blue"],
  "lime-green": ["mocha-mousse", "charcoal", "cream", "plum", "baby-blue"],
};

const textile: Record<string, string[]> = {
  "tomato-red": ["wool", "dark_denim", "medium_denim", "gold", "silver"],
  "powder-pink": ["wool", "light_denim", "silver"],
  "butter-yellow": ["wool", "dark_denim", "medium_denim", "cashmere", "silk"],
  "mocha-mousse": ["wool", "dark_denim", "medium_denim", "light_denim"],
  "lime-green": ["wool", "dark_denim", "medium_denim"],
};

function Carousels({ slides, color, description, interval = 12000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playVid, setplayVid] = useState(false);
  const [expand, setExpand] = useState(false);
  const slide = slides[currentIndex];
  const partners = palette[color] ?? [];
  const fabric = textile[color] ?? [];

  const next = () => setCurrentIndex((i) => (i + 1) % slides.length);

  useEffect(() => {
    setplayVid(false);
    if (!slide.vidUrl) return;
    
    const timer = setTimeout(() => {
      setplayVid(true);
    }, 3000);
  
    return () => clearTimeout(timer);
  }, [currentIndex, slide.vidUrl]);


  return (
    <>
    {expand ? (
      <ExpandCarousel
        slides={slides}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        onClose={() => setExpand(false)}
      /> 
    ) : (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "40px", backgroundColor: "#f7f7f7", padding: "0px 20px 0px 0px"}}>
          <div style={{ display: "flex", justifyContent: "center", flexDirection:"column" }}>
            <div style={{ width: "550px", height: "800px" }}>
              {playVid && slide.vidUrl ? (
                <video
                  key={slide.vidUrl}
                  src={slide.vidUrl}
                  autoPlay
                  muted
                  playsInline
                  loop
                  width="500"
                  height="700"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <img
                  src={slide.imageUrl}
                  alt={`${slide.designer} ${slide.season}`}
                  width="500"
                  height="700"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              )}
            </div>
          </div>

          {/* Runway Info */}
          <div style={{ margin: "0 auto", background: "none", padding:"40px 20px" }}>
              <h2 style={{ margin: "0 0 8px 0" }}>{slide.designer}</h2>
              <h3>{slide.season}</h3>
              <p>{description}</p>
              <p>Creative Director: {slide.director}</p>

              {slide.model && <p>Model: {slide.model}</p>}

              {partners.length > 0 && (
                <div>
                  <h3>Pairs with:</h3>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {partners.map((key) => (
                      <div
                        key={key}
                        title={pairings[key].name}
                        style={{
                          width: "45px",
                          height: "45px",
                          borderRadius: "50%",
                          background: pairings[key].hex,
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {fabric.length > 0 && (
                <div>
                  <h3>Fabrics:</h3>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {fabric.map((key) => (
                      <div
                        key={key}
                        title={fabrics[key].name}
                        style={{
                          width: "45px",
                          height: "45px",
                          borderRadius: "50%",
                          backgroundImage: `url(${fabrics[key].image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "right", translate:"0px 180px",}}>
                <button onClick={() => setExpand(true)} style={{border: "none", background:"none", cursor: "pointer" }}>
                  <img 
                    src="/images/Maximize.png"
                    alt="expand"
                    width="25px"
                    height="25px"
                  />
                </button>
              </div>
            </div>
          </div>
            
          {/* progress bars */}
          <div style={{ display: "flex", gap: "8px", width: "85vw", margin: "0 auto", paddingTop: "20px" }}>
            {slides.map((s, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to ${s.designer} ${s.season}`}
                style={{
                  flex: 1,
                  padding: "6px 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    display: "block",
                    height: "4px",
                    background: "grey",
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    onAnimationEnd={next}
                    style={{
                      display: "block",
                      height: "100%",
                      background: "black",
                      transformOrigin: "left",
                      transform: i < currentIndex ? "scaleX(1)" : "scaleX(0)",
                      animation:
                        i === currentIndex
                          ? `fill ${interval}ms linear forwards`
                          : "none",
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
      </div>
    )}
    </>

  );
}

export default Carousels;
