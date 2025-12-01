import { useState } from "react";
import "/src/components/App.css";
import ImageCard from "./ImageCard/ImageCard"; 
import imageData from "../data/images.json";

function App() {
  const [images, setImages] = useState(imageData);

  // Shuffle images randomly
  const shuffleImages = () => {
    const shuffled = [...images].sort(() => Math.random() - 0.5);
    setImages(shuffled);
  };

  return (
    <div>
      <div className="gallery">
        {images.map((img) => (
          <ImageCard key={img.id} image={img} />
        ))}
      </div>

      {/* Shuffle button at the bottom */}
      <button className="shuffle-button" onClick={shuffleImages}>
        Shuffle Images
      </button>
    </div>
  );
}

export default App;
