import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import '../style/Home.css'

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="home-wrapper">
      <div className="home-card">

        {/* BADGE */}
        <div className="home-badge">
          {pasteId ? "✏️ Edit Mode" : "✦ New Paste"}
        </div>

        {/* TITLE ROW — heading + input + button side by side */}
        <div className="home-title-row">
          <h1 className="home-title">
            {pasteId ? "Update Paste" : "Create New Paste"}
          </h1>
          <input
            type="text"
            placeholder="Enter a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="home-title-input"
          />
          <button onClick={createPaste} className="home-btn">
            {pasteId ? "Update" : "Save Paste"}
          </button>
        </div>

        <p className="home-subtitle">
          {pasteId ? "Make your changes and save below" : "Write anything — code, notes, or ideas"}
        </p>

        {/* EDITOR */}
        <div className="home-editor-wrap">
          <div className="editor-topbar">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="editor-label">content</span>
          </div>
          <textarea
            placeholder="// Start typing your content here..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="home-textarea"
          />
        </div>

      </div>
    </div>
  );
};

export default Home;