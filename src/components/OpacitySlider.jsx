
function OpacitySlider({ hero, updateHero }) {
  return (
    <section className="control-section">
      <h4>Image Opacity</h4>

      <label>{hero.imageOpacity}%</label>

      <input
        type="range"
        min="0"
        max="100"
        value={hero.imageOpacity}
        onChange={(e) =>
          updateHero("imageOpacity", Number(e.target.value))
        }
      />
    </section>
  );
}

export default OpacitySlider;
