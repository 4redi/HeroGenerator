function Typography({hero,updateHero}){
    return(
        <section className="control-section">
            <h4>Typography</h4>
            <label>Hero title</label>
            <input type="text" value={hero.title} 
            onChange={(e)=>updateHero("title",e.target.value)} />

            <label>Slogan</label>
            <textarea
            value={hero.slogan}
            onChange={(e)=>updateHero("slogan",e.target.value)}/>

            <label>Font family</label>
            <select
        value={hero.font}
        onChange={(e) => updateHero("font", e.target.value)}
      ><option value="Poppins">Poppins</option>
        <option value="Inter">Inter</option>
        <option value="Roboto">Roboto</option>
        <option value="Montserrat">Montserrat</option>
        <option value="Playfair Display">Playfair Display</option>
        <option value="Lato">Lato</option>
        <option value="Oswald">Oswald</option>
      </select>
      
      <label>Font size: {hero.fontSize}px</label>
      <input type="range"
      min="20"
      max="100"
      value={hero.fontSize}
      onChange={(e)=>updateHero("fontSize",Number(e.target.value))} />

      <label>Font weight</label>
      <select
        value={hero.fontWeight}
        onChange={(e) => updateHero("fontWeight", e.target.value)}
      >
        <option value="400">Regular</option>
        <option value="500">Medium</option>
        <option value="600">Semi Bold</option>
        <option value="700">Bold</option>
        <option value="800">Extra Bold</option>
      </select>


       <label>Text alignment</label>
      <select
        value={hero.textAlign}
        onChange={(e) => updateHero("textAlign", e.target.value)}
      >
        <option value="left">Left</option>
        <option value="center">Center</option>
        <option value="right">Right</option>
      </select>
    </section>
    );
}

export default Typography;