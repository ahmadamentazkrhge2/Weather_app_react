import React from "react";

export default function SearchBar({ cityName, setCityName, search }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") search();
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Search city..."
        className="w-full p-3 rounded-2xl bg-white/20 placeholder-white/70 text-white outline-none"
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        className="px-6 bg-white/20 text-white rounded-2xl hover:bg-white/30 transition flex items-center"
        onClick={search}
      >
        Search
      </button>
    </div>
  );
}
