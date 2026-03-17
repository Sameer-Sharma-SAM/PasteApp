import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import toast from 'react-hot-toast';
 import '../style/ViewPage.css'

const Viewpage = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const allPastes = useSelector((state) => state.paste.pastes)
  const dispatch = useDispatch();

  const paste = allPastes.filter((p) => p._id === id)[0];

  return (
    <div className="view-wrapper">
      <div className="view-container">

        {/* PAGE HEADER */}
        <div className="view-header">
          <div className="view-badge">👁 Viewing</div>
          <h1 className="view-title">{paste?.title || "Untitled Paste"}</h1>
          <p className="view-date">
            {paste?.createdAt
              ? `Saved on ${new Date(paste.createdAt).toLocaleDateString('en-US', {
                  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                })}`
              : ""}
          </p>
        </div>

        {/* ACTION BAR */}
        <div className="view-action-bar">
          <button
            onClick={() => {
              navigator.clipboard.writeText(paste?.content);
              toast.success("Copied to clipboard!");
            }}
            className="view-btn view-btn-copy"
          >
            ⎘ Copy
          </button>

          <button
            onClick={() => navigate(`/?pasteId=${id}`)}
            className="view-btn view-btn-edit"
          >
            ✎ Edit
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/paste/${id}`);
              toast.success("Share link copied!");
            }}
            className="view-btn view-btn-share"
          >
            ↗ Share
          </button>
        </div>

        {/* EDITOR BLOCK */}
        <div className="view-editor-wrap">
          <div className="view-editor-topbar">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="view-editor-label">read only</span>
          </div>
          <textarea
            value={paste?.content}
            disabled={true}
            className="view-textarea"
            placeholder="No content available..."
          />
        </div>

      </div>
    </div>
  )
}

export default Viewpage