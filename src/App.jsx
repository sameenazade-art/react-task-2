import { useState, useEffect } from "react";

function TextEditor() {
  const [text, setText] = useState("");


  useEffect(() => {
    const saveText = localStorage.getItem("editorText");
    if (saveText) {
      setText(saveText);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("editorText", text);
  }, [text]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mətn redaktoru</h2>

      <textarea
        placeholder="Mətni bura yazın..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <p>Mətnin uzunluğu: {text.length}</p>
    </div>
  );
}

export default TextEditor;