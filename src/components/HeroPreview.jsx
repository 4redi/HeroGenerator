
function HeroPreview({ hero }) {
  const contentJustification =
    hero.textAlign === "left"
      ? "flex-start"
      : hero.textAlign === "right"
        ? "flex-end"
        : "center";

  return (
    <div
      className="hero-preview"
      style={{
        backgroundColor: hero.backgroundColor,
        fontFamily: `"${hero.font}", sans-serif`,
        justifyContent: contentJustification,
      }}
    >
      <div
        className="hero-background"
        style={{
          backgroundImage: `url("${hero.backgroundImage}")`,
          opacity: hero.imageOpacity / 100,
        }}
      />

      <div
        className="hero-content"
        style={{
          textAlign: hero.textAlign,
          width: "min(100%, 700px)",
        }}
      >
        <h1
          style={{
            color: hero.titleColor,
            fontSize: `clamp(20px, ${hero.fontSize / 10}vw, ${hero.fontSize}px)`,
            fontWeight: hero.fontWeight,
          }}
        >
          {hero.title}
        </h1>

        <p style={{ color: hero.sloganColor }}>
          {hero.slogan}
        </p>
      </div>
    </div>
  );
}

export default HeroPreview;
