import React, { useState } from "react";

export default function WeatherApp() {
  const API_key = `1c6347cf6f33ff47d366c600fe11cde4`;
  const [data, setData] = useState(null); 
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      search();
    }
  }

  function search() {
    if (!cityName.trim()) {
      alert("Enter a valid city");
      return;
    }

    setLoading(true);
    setError("");
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_key}`)
      .then((res) => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then((data) => {
        setData(data);
        
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 w-full max-w-sm shadow-xl text-white">
        <h1 className="text-center pb-5 text-3xl">Weather App</h1>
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

        {loading && (
          <div className="flex justify-center mt-4">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        )}

        {error && <p className="text-center mt-4 text-red-400">{error}</p>}

        {data?.main && data?.weather && !loading && !error && (
          <div>
            <div className="text-center">
              <h1 className="text-4xl font-bold">{data.name}</h1>
              <p className="text-xl opacity-80 mt-1">{data.weather[0].description}</p>
            </div>

            <div className="text-center mt-6">
              <p className="text-7xl font-semibold">
                {Math.round(data.main.temp - 273.15)}°C
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-sm">
              <div className="bg-white/20 rounded-2xl p-3 text-center">
                <p className="font-medium">Humidity</p>
                <p className="mt-1 text-lg">{data.main.humidity}%</p>
              </div>

              <div className="bg-white/20 rounded-2xl p-3 text-center">
                <p className="font-medium">Wind</p>
                <p className="mt-1 text-lg">{data.wind.speed} km/h</p>
              </div>

              <div className="bg-white/20 rounded-2xl p-3 text-center">
                <p className="font-medium">Feels Like</p>
                <p className="mt-1 text-lg">{Math.round(data.main.feels_like - 273.15)}°C</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
