import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from "../redux/pasteSlice";
import toast from 'react-hot-toast';
import { Link } from "react-router-dom";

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
    <div className="min-h-screen w-full bg-gray-950 py-6 px-6">
      <div className="max-w-6xl mx-auto">

        <h3 className="text-3xl font-bold text-white tracking-tight">
          Find Your Paste Here
        </h3>

        <input
          className="mt-2 p-2 w-full max-w-xl rounded-xl bg-gray-900 text-gray-200
                     border border-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500
                     placeholder-gray-500"
          type='text'
          placeholder='Search here'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex flex-col gap-6 mt-8">
          {filteredData.length > 0 && filteredData.map((paste) => {
            return (
              <div
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg"
                key={paste._id}
              >
                <div className="text-xl font-semibold text-white mb-2">
                  {paste.title}
                </div>

                <div className="text-gray-300 whitespace-pre-wrap mb-4">
                  {paste.content}
                </div>

                <div className="flex flex-wrap gap-3">

                  <Link
                    to={`/?pasteId=${paste?._id}`}
                    className="px-3 py-1.5 rounded text-sm font-medium border border-yellow-400 text-yellow-400 
                               transition-all duration-200 hover:border-yellow-500 hover:text-yellow-500"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(paste?._id)}
                    className="px-3 py-1.5 rounded text-sm font-medium border border-red-500 text-red-500
                               transition-all duration-200 hover:border-red-600 hover:text-red-600"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/paste/${paste?._id}`);
                      toast.success("Share link copied to clipboard");
                    }}
                    className="px-3 py-1.5 rounded text-sm font-medium border border-green-500 text-green-500
                               transition-all duration-200 hover:border-green-600 hover:text-green-600"
                  >
                    Share
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied to Clipboard");
                    }}
                    className="px-3 py-1.5 rounded text-sm font-medium border border-gray-400 text-gray-400
                               transition-all duration-200 hover:border-gray-300 hover:text-gray-200"
                  >
                    Copy
                  </button>

                  <Link
                    to={`/paste/${paste._id}`}
                    className="px-3 py-1.5 rounded text-sm font-medium border border-indigo-500 text-indigo-500
                               transition-all duration-200 hover:border-indigo-600 hover:text-indigo-600"
                  >
                    View
                  </Link>

                </div>
              </div>
            )
          })}
        </div>

      </div>
    </div>
  )
}

export default Paste
