import { useEffect, useState } from "react";
import type { WeatherThings } from "../type/interface";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faBolt,
  faCloud,
  faCloudRain,
  faSmog,
  faSnowflake,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { Loader, Search, Wind } from "lucide-react";

const WeatherApp = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherThings | null>(null);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [loading, setLoading] = useState(false);

  const ApiKey = "fb82268a8efeea6a1d707dff90585248";
  const BASEURL = "https://api.openweathermap.org/data/2.5/weather";
  const getweather = async (city: string, unit: "metric" | "imperial") => {
    return axios.get(`${BASEURL}?q=${city}&units=${unit}&appid=${ApiKey}`);
  };

  const weatherSearch = async () => {
    setLoading(true);
    if (!city) return;
    try {
      const response = await getweather(city, unit);
      setWeather(response.data);
      console.log("Response", response);
    } catch (error: any) {
      alert("data not found!!!!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (weather) {
      weatherSearch();
    }
  }, [unit]);
  const condition = weather?.weather?.[0].main;

  const getWeatherIcon = () => {
    switch (condition) {
      case "Clear":
        return faSun;
      case "Clouds":
        return faCloud;
      case "Rain":
      case "Dizzel":
        return faCloudRain;
      case "Thunserstrom":
        return faBolt;
      case "Snow":
        return faSnowflake;
      case "Haze":
      case "Mist":
      case "Fog":
      case "Smoke":
        return faSmog;
      default:
        return faCloud;
    }
  };

  return (
    <div>
      <div className="flex flex-col items-center ">
        <h1 className="text-indigo-700 text-6xl text-center mt-4 font-bold">
          Weather-App 📱
        </h1>
        {/* this is main box */}
        <div className="flex p-8 flex-col items-center gap-5 shadow-2xl  bg-gradient-to-br from-[#38bdf8] to-[#6366f1] shadow-[0_8px_20px_rgba(56,189,248,0.25)] duration-200 ease-in-out p-2 text-white  rounded-2xl w-[500px]  justify-center mt-5">
          {/* this is the input box where user can search for any city */}
          <div className="flex gap-3">

          <input
            className="h-[50px] w-[300px] outline-none text-xl text-black font-semibold p-3 rounded-xl"
            type="text"
            placeholder="Enter a city...🔎"
            onChange={(e) => setCity(e.target.value)}
            value={city}
          />
          {/* this is the search button where you can search for cities!!!! */}
          <button
            className=" h-[50px] w-[50px] p-3 hover:text-black font-bold text-white bg-indigo-400 hover:bg-indigo-500  text-xl rounded-xl"
            onClick={weatherSearch}
          >
          <Search size={28}/>
          </button>
          </div>
          {/* this is the temparature button where you can see the temperature in celcius and farenhite */}
          <div className="flex gap-4">
            <button
              className="border h-[45px] w-[45px] text-xl rounded-md font-semibold bg-indigo-300 text-white hover:bg-indigo-200 hover:text-black"
              onClick={() => setUnit("metric")}
              disabled={unit === "metric"}
            >
              °C
            </button>
            <button
              className="border h-[45px] w-[45px] text-xl rounded-md font-semibold bg-indigo-300 text-white hover:bg-indigo-200 hover:text-black"
              onClick={() => setUnit("imperial")}
              disabled={unit === "imperial"}
            >
              °F
            </button>
          </div>

          {/* //here are the data which is coming   */}
          {loading && (
            <p className="text-gray-400 text-l">
              <Loader size={35} />
            </p>
          )}
          {/* data is fetching here !!!!! */}
          {weather && (
            <div className="text-xl">
              <FontAwesomeIcon
                className="h-[85px] w-[200px] mb-3"
                icon={getWeatherIcon()}
              />
              <p>
                <span className="font-bold">City :</span>{" "}
                <span className="font-medium">{weather.name}</span>
              </p>
              <p>
                <span className="font-bold">Temparature :</span>{" "}
                <span className="font-medium">{weather.main.temp} </span>
                {unit === "metric" ? "°C" : "°F"}
              </p>
              <p>
                <span className="font-bold">Humidity : </span>{" "}
                <span className="font-medium">
                  {weather.main.humidity}
                </span>{" "}
              </p>
              <p>
                <span className="font-bold"> Condition :</span>{" "}
                <span className="font-medium">{condition}</span>{" "}
              </p>
              
                <p className="flex gap-2 items-center">
                  <span className="font-bold"> Wind Speed :</span>{" "}
                  <span className="font-medium">
                    {weather.wind.speed}{" "}
                  </span>{" "}
                  <span><Wind /></span>
                </p>
             
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default WeatherApp;
