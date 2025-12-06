import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import toast from 'react-hot-toast';


const Viewpage = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const allPastes = useSelector((state) => state.paste.pastes)
  const dispatch = useDispatch();

  const paste = allPastes.filter((p) => p._id === id)[0];

  return (
    <div className="h-screen w-screen bg-gray-900 px-6 py-6 overflow-hidden">
      <div className="h-full w-full bg-gray-800 rounded-2xl p-8 shadow-xl">

        {/* <h1 className="text-center text-4xl font-bold text-white mb-8">
          {pasteId ? "Update Paste" : "Create New Paste"}
        </h1> */}

        {/* FULL WIDTH INPUT + BUTTONS */}
        <div className="flex gap-4 w-full mb-6">
          <input
            type="text"
            placeholder="Enter Title Here"
            value={paste?.title}
            disabled={true}
            className="flex-1 p-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={() => {
              navigator.clipboard.writeText(paste?.content);
              toast.success("Copied to Clipboard")
            }}
            className="px-6 p-4 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold text-white transition"
          >
            Copy
          </button>

          <button
            onClick={() => {
              navigate(`/?pasteId=${id}`);
            }}
            className="px-6 p-4 rounded-xl bg-yellow-600 hover:bg-yellow-700 font-semibold text-white transition"
          >
            Edit
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/paste/${id}`);
              toast.success("Share link copied to clipboard")
            }}
            className="px-6 p-4 rounded-xl bg-green-600 hover:bg-green-700 font-semibold text-white transition"
          >
            Share
          </button>
        </div>

        {/* FULL WIDTH TEXTAREA */}
        <textarea
          rows={18}
          placeholder="Enter Content Here"
          value={paste?.content}
          disabled={true}
          className="w-full h-[70%] p-4 rounded-xl bg-gray-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        ></textarea>

      </div>
    </div>
  )
}

export default Viewpage