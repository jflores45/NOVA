import { useState, useEffect } from "react";
import type { TrendSlide } from "../../types/Trend";

type ExpandCarouselProps = {
  slides: TrendSlide[];
  currentIndex: number;
  setCurrentIndex: (v: number) => void;
  onClose: () => void;
};

function ExpandCarousel({
  slides,
  currentIndex,
  setCurrentIndex,
  onClose,
}: ExpandCarouselProps) {

  const slide = slides[currentIndex];
  const [playVid, setplayVid] = useState(false);
  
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
    <div style={{ display:"flex", position: "fixed", inset: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0, 0, 0, 0.9)", zIndex: 2000,justifyContent: "center", }}>
        
        <button onClick={onClose} style={{ position: "absolute", top: "30px", right: "100px", border: "none", background: "none", fontSize: "20px", fontWeight: "100", cursor: "pointer", color: "white" }}>x</button>
       
        <div style ={{display:"flex", flexDirection:"row",  gap:"10px"}}>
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

            {/* preview slides */}
            <div style={{display:"flex", justifyContent: "center", flexDirection: "column", gap: "2px"}}>
                {slides.map((slide, index) => (
                    <div key={index} onClick={() => setCurrentIndex(index)} style={{ cursor: "pointer", border: currentIndex === index ? "1px solid white" : "1px solid transparent", margin:"0",  boxSizing: "border-box",  width:"100px", height:"150px"}}>
                        <img
                            src={slide.imageUrl}
                            alt={`${slide.designer} ${slide.season}`}
                            width="100"
                            height="150"
                            style={{ objectFit: "cover" , width: "100%", height: "100%",}}
                        />
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}

export default ExpandCarousel;