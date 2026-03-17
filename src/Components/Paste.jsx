import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from "../redux/pasteSlice";
import toast from 'react-hot-toast';
import { Link } from "react-router-dom";
import '../style/Paste.css'

const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes)
  const [searchTerm, setSearchTerm] = useState('')
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId))
  }

  return (
    <div className="paste-wrapper">
      <div className="paste-container">

        {/* PAGE HEADER */}
        <div className="paste-page-header">
          <div className="paste-page-badge">✦ Your Collection</div>
          <h1 className="paste-page-title">All Pastes</h1>
          <p className="paste-page-sub">Search, view, edit or share your saved pastes</p>
        </div>

        {/* SEARCH */}
        <div className="paste-search-wrap">
          <span className="paste-search-icon">⌕</span>
          <input
            type='text'
            placeholder='Search by title...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="paste-search-input"
          />
        </div>

        {/* EMPTY STATE */}
        {filteredData.length === 0 && (
          <div className="paste-empty">
            <span className="paste-empty-icon">📋</span>
            <p>No pastes found</p>
          </div>
        )}

        {/* PASTE CARDS */}
        <div className="paste-list">
          {filteredData.map((paste, index) => (
            <div
              className="paste-card"
              key={paste._id}
              style={{ animationDelay: `${index * 0.07}s` }}
            >
              {/* CARD TOP */}
              <div className="paste-card-top">
                <h2 className="paste-card-title">{paste.title}</h2>
                <span className="paste-card-date">
                  {new Date(paste.createdAt).toLocaleDateString('en-US', {
                    month: 'short', day: 'numeric', year: 'numeric'
                  })}
                </span>
              </div>

              {/* CONTENT PREVIEW */}
              <p className="paste-card-content">{paste.content}</p>

              {/* DIVIDER */}
              <div className="paste-card-divider" />

              {/* ACTION BUTTONS */}
              <div className="paste-card-actions">

                <Link to={`/?pasteId=${paste?._id}`} className="paste-btn paste-btn-edit">
                  ✎ Edit
                </Link>

                <button
                  onClick={() => handleDelete(paste?._id)}
                  className="paste-btn paste-btn-delete"
                >
                  ✕ Delete
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/paste/${paste?._id}`);
                    toast.success("Share link copied!");
                  }}
                  className="paste-btn paste-btn-share"
                >
                  ↗ Share
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success("Copied to clipboard!");
                  }}
                  className="paste-btn paste-btn-copy"
                >
                  ⎘ Copy
                </button>

                <Link to={`/paste/${paste._id}`} className="paste-btn paste-btn-view">
                  → View
                </Link>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Paste