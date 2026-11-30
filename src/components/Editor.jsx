import Typography from "./Typography";
import ColorPicker from "./ColorPicker";
import ImageSelector from "./ImageSelector";
import OpacitySlider from "./OpacitySlider";


function Editor({ hero, updateHero }) {
    return (
        <aside className="editor">
            <Typography hero={hero} updateHero={updateHero} />
            <div className="editor-divider" />
            <ImageSelector hero={hero} updateHero={updateHero} />

            <OpacitySlider hero={hero} updateHero={updateHero} />

            <div className="editor-divider" />

            <ColorPicker hero={hero} updateHero={updateHero} />
        </aside>
    );
}

export default Editor;