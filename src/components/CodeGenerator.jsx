
import { useState } from "react";
import {
  generateHTML,
  generateCSS,
  generateReact,
} from "../utils/generateCode";
import { X, Copy, Check } from "lucide-react";

function CodeGenerator({ hero, onClose }) {
  const [activeTab, setActiveTab] = useState("HTML");
  const [copied, setCopied] = useState(false);

  const code = {
    HTML: generateHTML(hero),
    CSS: generateCSS(hero),
    React: generateReact(hero),
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code[activeTab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      alert("Unable to copy. Please select and copy the code manually.");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="code-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="code-header">
          <div>
            <h2>Generated Code</h2>
            <p>Your hero section is ready!</p>
          </div>

          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="code-tabs">
          {Object.keys(code).map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => {
                setActiveTab(tab);
                setCopied(false);
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <pre className="code-output">
          <code>{code[activeTab]}</code>
        </pre>

        <button className="copy-btn" onClick={copyCode}>
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>
    </div>
  );
}

export default CodeGenerator;
