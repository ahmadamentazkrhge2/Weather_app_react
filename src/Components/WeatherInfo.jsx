import React from "react";

export default function WeatherInfo({ data }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold">{data.name}</h1>
      <p className="text-xl opacity-80 mt-1 flex items-center justify-center gap-2">
        {data.weather[0].description}
        {/* <img
          src={`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
          alt={data.weather[0].description}
        /> */}
      </p>

      <div className="text-center mt-6">
        <p className="text-7xl font-semibold">
          {Math.round(data.main.temp - 273.15)}°C
        </p>
      </div>
    </div>
  );
}
