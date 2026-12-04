import { useState, useEffect } from "react";
import type { TrendSlide } from "../../types/Trend";

type CarouselProps = {
  slides: TrendSlide[];
  color: string;
  description: string;
  interval?: number;
};

// const colorInfo: Record<string, string> = {
//   "tomato-red":
//     "Confident, a little theatrical. Tomato red is the coat you spot from across the street, and it's best worn without apology. Pair it with mocha, cream and washed denim, keep everything else quiet, and let one piece carry the red. It gets real depth in knit, leather and satin.",

//   "powder-pink":
//     "Soft, warm and a little nostalgic, powder pink feels like a quiet morning, delicate without being sweet. Layer it with butter yellow or cream for a tonal look, or ground it with mocha. It looks best in fluid fabrics like silk, fine knit and cotton poplin.",

//   "butter-yellow":
//     "Creamy, bright and easy, butter yellow brings light into a wardrobe without shouting about it. Wear it against denim, white or powder pink, or with mocha for contrast. Cashmere and soft cotton make the color look even richer.",

//   "mocha-mousse":
//     "Deep, warm and expensive-looking, mocha is the color of an understated wardrobe that never has to try. It works as the base for everything else in the palette, especially tomato red and butter yellow. Suede, wool and leather give it the most richness.",

//   "lime-green":
//     "Sharp, playful and unexpected, lime green is the one with an edge, the shade you wear when you want to be remembered. Use it as an accent against mocha or deep neutrals, such as a bag, a scarf or one piece in a sea of dark tones. A little goes a long way.",
// };

const palette: Record<string, { name: string; hex: string }> = {
  "tomato-red": { name: "Tomato red", hex: "#d00c23" },
  "powder-pink": { name: "Powder pink", hex: "#f0cec0" },
  "butter-yellow": { name: "Butter yellow", hex: "#faf7d9" },
  "mocha-mousse": { name: "Mocha mousse", hex: "#56433a" },
  "lime-green": { name: "Lime green", hex: "#aaad2b" },
  cream: { name: "Cream", hex: "#f3ece0" },
  denim: { name: "Washed denim", hex: "#8fa3b8" },
  wool: { name: "Wool", hex: "#8fa3b8" },
  white: { name: "White", hex: "#ffffff" },
  charcoal: { name: "Charcoal", hex: "#2b2b2b" },
};

const pairings: Record<string, string[]> = {
  "tomato-red": ["mocha-mousse", "cream", "denim"],
  "powder-pink": ["butter-yellow", "mocha-mousse", "tomato-red"],
  "butter-yellow": ["denim", "lime-green", "mocha-mousse", "charcoal"],
  "mocha-mousse": ["tomato-red", "butter-yellow", "lime-green"],
  "lime-green": ["mocha-mousse", "charcoal"],
};

function Carousels({ slides, color, description, interval = 12000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playVid, setplayVid] = useState(false);
  const slide = slides[currentIndex];
  const partners = pairings[color] ?? [];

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
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "40px"}}>
        <div style={{ display: "flex", justifyContent: "center", flexDirection:"column" }}>
          <div style={{ width: "500px", height: "700px" }}>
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
        <div style={{ margin: "0 auto", background: "none" }}>
            <h2 style={{ margin: "0 0 8px 0" }}>{slide.designer}</h2>
            <h3>{slide.season}</h3>

            {/* <p>{colorInfo[color]}</p> */}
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
                      title={palette[key].name}
                      style={{
                        width: "45px",
                        height: "45px",
                        borderRadius: "50%",
                        background: palette[key].hex,
                        border: "1px solid rgba(255,255,255,0.3)",
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {partners.length > 0 && (
              <div>
                <h3>Best in:</h3>
                <div style={{ display: "flex", gap: "10px" }}>
                  {partners.map((key) => (
                    <div
                      key={key}
                      title={palette[key].name}
                      style={{
                        width: "45px",
                        height: "45px",
                        borderRadius: "50%",
                        background: palette[key].hex,
                        border: "1px solid rgba(255,255,255,0.3)",
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            
            <div style={{ display: "flex", justifyContent: "right", translate:"0px 140px"}}>
              <button>
                <img 
                  src="/images/Maximize.png"
                  alt="expand"
                  width="25px"
                  height="25px"
                />
              </button>

              {/* {isPlaying ? (
                  <button
                    onClick={() => setIsPlaying(false)}
                    style={{ background: "none", border: "none", paddingRight: "28px" }}
                  >
                    <img
                      src="/images/Pause.png"
                      alt="Pause"
                      style={{ height: "25px" }}
                    />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsPlaying(true)}
                    style={{ background: "none", border: "none", paddingRight: "28px" }}
                  >
                    <img src="/images/Play.png" alt="Play" style={{ height: "25px" }} />
                  </button>
                )} */}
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
                padding: "12px 0",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  display: "block",
                  height: "3px",
                  background: "grey",
                  borderRadius: "2px",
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
      {/* <div style={{ textAlign: "center", lineHeight: "0.8" }}>
        <p>{slide.designer}</p>
        <p>{slide.season}</p>
      </div> */}
    </div>

  );
}

export default Carousels;
