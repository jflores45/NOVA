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
  "tomato-red": ["wool", "dark_denim", "medium_denim"],
  "powder-pink": ["wool", "light_denim", "silver"],
  "butter-yellow": ["wool", "dark_denim", "medium_denim", "cashmere", "silk"],
  "mocha-mousse": ["wool", "dark_denim", "medium_denim", "light_denim"],
  "lime-green": ["wool", "dark_denim", "medium_denim"],
};
const metallics: Record<string, string[]> = {
  "tomato-red": ["gold", "silver"],
  "powder-pink": ["wool", "light_denim", "silver"],
  "butter-yellow": ["silk"],
  "mocha-mousse": ["silk"],
  "lime-green": ["silk"],
};

function Carousels({ slides, color, description, interval = 12000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playVid, setplayVid] = useState(false);
  const [expand, setExpand] = useState(false);
  const slide = slides[currentIndex];
  const partners = palette[color] ?? [];
  const fabric = textile[color] ?? [];
  const metals = metallics[color] ?? [];

  const next = () => setCurrentIndex((i) => (i + 1) % slides.length);
  const [prevIndex, setPrevIndex] = useState(currentIndex);

  if (currentIndex !== prevIndex) {
    setPrevIndex(currentIndex);
    setplayVid(false);
  }
  useEffect(() => {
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
        <div style={{ display: "flex", justifyContent: "space-between", backgroundColor: "#f7f7f7", padding: "0px 20px 0px 0px"}}>
          <div style={{ display: "flex", justifyContent: "center", flexDirection:"column" }}>
            <div style={{ width: "550px", height: "800px"}}>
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
          
          <div style={{ display: "flex", background:"#171717", marginRight: "20px"}}>
              <button onClick={() => setExpand(true)} style={{border: "none", background:"none", cursor: "pointer", width:"36px", display: "flex", alignItems: "center", }}>
                <img 
                  src="/images/menu.png"
                  alt="expand"
                  width="35px"
                  height="25px"
                  style={{ transform: "rotate(90deg)",}}
                />
              </button>
          </div>

          {/* Runway Info */}
          <div style={{ margin: "0 auto", background: "none", padding:"40px 40px", marginBottom: "20px"}}>
              
              <div>
                <h3 style={{ margin: "0 0 8px 0" }}>{slide.designer?.toUpperCase()} &middot; RUNWAY EDITORIAL</h3>
                <h4 style={{ margin: "0 0 12px 0" }}>{slide.season}</h4>
                <p>{description}</p>
              </div>
              
              <div style={{paddingBottom:"10px"}}>
                <div style={{display:"flex", justifyContent:"space-between"}}>
                  <p>CREATIVE DIRECTOR: </p>
                  <p>{slide.director}</p>
                </div>
                <hr/>
               
                <div style={{display:"flex", justifyContent:"space-between"}}>
                  <p>MODEL: </p>
                  {slide.model && <p>{slide.model}</p>}
                </div>
                <hr/>
              </div>
              
              {partners.length > 0 && (
                <div>
                  <h4 style={{ marginBottom: "12px" }}>COMPLEMENTARY COLORS:</h4>
                  <div style={{ display: "flex", gap: "14px", }}>
                    {partners.map((key) => (
                      <div
                        key={key}
                        title={pairings[key].name}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          background: pairings[key].hex,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {fabric.length > 0 && (
                <div>
                  <h4 style={{ marginBottom: "12px" }}>FABRIC & TEXTURE:</h4>
                  <div style={{ display: "flex", gap: "14px" }}>
                    {fabric.map((key) => (
                      <div
                        key={key}
                        title={fabrics[key].name}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          backgroundImage: `url(${fabrics[key].image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {metals.length > 0 && (
                <div>
                  <h4 style={{ marginBottom: "12px" }}>METAL ACCENTS:</h4>
                  <div style={{ display: "flex", gap: "14px" }}>
                    {metals.map((key) => (
                      <div
                        key={key}
                        title={fabrics[key].name}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          backgroundImage: `url(${fabrics[key].image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
         
          {/* progress bars */}
          <div style={{ display: "flex", gap: "10px", width: "85vw", margin: "0 auto", paddingTop: "20px" }}>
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
                    background: "#D8D8D8",
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <span
                    onAnimationEnd={next}
                    style={{
                      display: "block",
                      height: "100%",
                      background: "#171717",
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
