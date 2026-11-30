import { useState } from 'react'
import './App.css'
import Editor from "./components/Editor";
import HeroPreView from "./components/HeroPreview";
import CodeGenerator from "./components/CodeGenerator";
import Footer from "./components/Footer";

function App() {
  const [hero, setHero] = useState({
    title:"Build something cool",
    slogan:"Create beautiful stuff with us",
    font:"Poppins",
    fontSize:48,
    fontWeight:"700",
    textAlign:"left",
    titleColor:"#ffffff",
    sloganColor:"#eeeeee",
    backgroundColor:"#172033",
    backgroundImage:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
    imageOpacity: 70,
  });

  const updateHero=(key,value)=>{
    setHero((prev)=>({
      ...prev,
      [key]:value,
    }));
  }

  const [showCode,setShowCode]=useState(false);

  return (
    <>
      <div className="app">
        <header className="navbar">
          <div className="title">
            <h2>Hero<span>Generator</span></h2>
          <h5>(faster)</h5>
          </div>
          <button onClick={() => setShowCode(true)}>
          Generate Code
        </button>
        </header>

        <main className='workspace'>
          <section className='preview-area'>
            <div className="preview-heading">
              <h3>Live preview</h3>
              <span>Changes update automatically</span>
            </div>

            <HeroPreView hero={hero}/>
          </section>
          <Editor hero={hero} updateHero={updateHero}/>
        </main>

         {showCode && (
        <CodeGenerator
          hero={hero}
          onClose={() => setShowCode(false)}
        />
      )}
         <Footer/>
      </div>

    </>
  )
}

export default App
