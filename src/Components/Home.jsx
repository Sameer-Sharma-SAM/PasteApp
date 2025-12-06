import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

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
    <div className="min-h-screen w-full bg-gray-950 py-6 px-4">
      <div className="max-w-5xl mx-auto bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl p-8">

        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-10 tracking-tight">
          {pasteId ? "Update Paste" : "Create New Paste"}
        </h1>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Enter Title Here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-4 rounded-xl bg-gray-800 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 border border-gray-700"
          />

          <button
            onClick={createPaste}
            className="px-6 py-4 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all duration-200 shadow-md"
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>
        </div>

        <textarea
          rows={18}
          placeholder="Enter Content Here"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full min-h-[400px] p-5 rounded-xl bg-gray-800 text-gray-100 border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        ></textarea>

      </div>
    </div>
  );
};

export default Home;
