import React, { useState } from "react";
import SearchBar from "./SearchBar";
import { motion } from "framer-motion";
import WeatherDetails from "./WeatherDetails";
import WeatherInfo from "./WeatherInfo";

export default function WeatherApp() {
  const API_key = `1c6347cf6f33ff47d366c600fe11cde4`;
  const [data, setData] = useState(null);
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function search() {
    if (!cityName.trim()) {
      alert("Enter a valid city");
      return;
    }

    setLoading(true);
    setError("");

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_key}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then((data) => setData(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  const getBackground = (weather) => {
    if (!weather) return "from-blue-500 to-indigo-700";
    const main = weather.main.toLowerCase();
    if (main.includes("cloud")) return "from-gray-400 to-gray-600";
    if (main.includes("rain")) return "from-blue-700 to-gray-700";
    if (main.includes("snow")) return "from-white to-blue-300";
    if (main.includes("clear")) return "from-yellow-400 to-orange-500";
    return "from-blue-500 to-indigo-700";
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${getBackground(
        data?.weather[0]
      )} flex items-center justify-center p-6 transition-colors duration-700`}
    >
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 w-full max-w-sm shadow-xl text-white">
        <h1 className="text-center pb-5 text-3xl font-bold">Weather App</h1>
        <SearchBar
          cityName={cityName}
          setCityName={setCityName}
          search={search}
        />

        {loading && (
          <div className="flex justify-center mt-4">
            <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        )}

        {error && <p className="text-center mt-4 text-red-400">{error}</p>}

        {data?.main && data?.weather && !loading && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <WeatherInfo data={data} />
            <WeatherDetails data={data} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
