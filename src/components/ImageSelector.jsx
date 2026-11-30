
import { useState } from "react";

const examples = [
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600",
];

function ImageSelector({ hero, updateHero }) {
  const [imageUrl, setImageUrl] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const image = URL.createObjectURL(file);
      updateHero("backgroundImage", image);
    }
  };

  return (
    <section className="control-section">
      <h4>Background image</h4>

      <div className="image-grid">
        {examples.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Hero example N.${index + 1}`}
            className={
              hero.backgroundImage === img ? "selected" : ""
            }
            onClick={() => updateHero("backgroundImage", img)}
          />
        ))}
      </div>

      <label>Image URL</label>

      <input
        type="url"
        placeholder="Paste image URL..."
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button
        className="secondary-btn"
        onClick={() => {
          if (imageUrl.trim()) {
            updateHero("backgroundImage", imageUrl.trim());
            setImageUrl("");
          }
        }}
      >
        Add image URL
      </button>

      <label>Upload your own image</label>

      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
      />
    </section>
  );
}

export default ImageSelector;
