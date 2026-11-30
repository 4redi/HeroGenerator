
export function generateHTML(hero) {
  return `<section class="hero">
  <div class="hero-content">
    <h1>${escapeHTML(hero.title)}</h1>
    <p>${escapeHTML(hero.slogan)}</p>
  </div>
</section>`;
}

export function generateCSS(hero) {
  const justifyContent =
    hero.textAlign === "left"
      ? "flex-start"
      : hero.textAlign === "right"
        ? "flex-end"
        : "center";

  return `
@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    hero.font
  ).replace(/%20/g, "+")}:wght@400;500;600;700;800&display=swap');

.hero {
  position: relative;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: ${justifyContent};
  padding: 40px;
  overflow: hidden;
  background-color: ${hero.backgroundColor};
  text-align: ${hero.textAlign};
  font-family: '${hero.font}', sans-serif;
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("${hero.backgroundImage}");
  background-size: cover;
  background-position: center;
  opacity: ${hero.imageOpacity / 100};
}

.hero-content {
  position: relative;
  z-index: 1;
  width: min(100%, 700px);
}

.hero h1 {
  color: ${hero.titleColor};
  font-size: ${hero.fontSize}px;
  font-weight: ${hero.fontWeight};
}

.hero p {
  color: ${hero.sloganColor};
  font-size: 18px;
}
`;
}

export function generateReact(hero) {
  return `function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>${hero.title.replace(/[{}]/g, "")}</h1>
        <p>${hero.slogan.replace(/[{}]/g, "")}</p>
      </div>
    </section>
  );
}

export default Hero;`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}
