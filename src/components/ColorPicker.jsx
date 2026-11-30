
function ColorPicker({ hero, updateHero }) {
  const colors = [
    { label: "Title color", key: "titleColor" },
    { label: "Slogan color", key: "sloganColor" },
    { label: "Background color", key: "backgroundColor" },
  ];

  return (
    <section className="control-section">
      <h4>Colors</h4>

      {colors.map((color) => (
        <div className="color-control" key={color.key}>
          <label>{color.label}</label>

          <input
            type="color"
            value={hero[color.key]}
            onChange={(e) =>
              updateHero(color.key, e.target.value)
            }
          />
        </div>
      ))}
    </section>
  );
}

export default ColorPicker;
