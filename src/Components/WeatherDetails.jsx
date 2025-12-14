import React from "react";

export default function WeatherDetails({ data }) {
  return (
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
        <p className="mt-1 text-lg">
          {Math.round(data.main.feels_like - 273.15)}°C
        </p>
      </div>
    </div>
  );
}
