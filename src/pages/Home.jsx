import { useEffect, useState } from "react";

const Home = () => {
  const [city, setCity] = useState("Nagpur"); // default city
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchApi = async (cityName) => {
    try {
      setLoading(true);
      setError("");

      const api = `http://api.weatherapi.com/v1/current.json?key=62ce104b156546f1bc0103820252012&q=${cityName}`;

      const response = await fetch(api);
      const data = await response.json();

      if (data.error) {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
      console.log(err)
    } finally {
      setLoading(false);
    }
  };

  // Load default city weather on first render
  useEffect(() => {
    console.log("jhvknk")
    fetchApi(city);
  },[]);

  const handleSearch = () => {
    if (search.trim() === "") {
      fetchApi("Nagpur");
      setCity("Nagpur");
    } else {
      fetchApi(search);
      setCity(search);
    }
    setSearch("");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-linear-to-br from-sky-100 to-blue-200 ">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6">

        {/* Search Field */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-600">Fetching weather...</p>
        )}

        {/* Error */}
        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {/* Weather Info */}
        {weather && !loading && (
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-semibold text-gray-800">
              {weather.location.name}, {weather.location.region}
            </h2>

            <p className="text-gray-600">
              {weather.current.condition.text}
            </p>

            <div className="flex justify-center">
              <img
                src={weather.current.condition.icon}
                alt="weather icon"
              />
            </div>

            <div className="text-5xl font-bold text-blue-600">
              {weather.current.temp_c}°C
            </div>

            {/* Extra Info */}
            <div className="grid grid-cols-3 gap-4 mt-6 text-sm text-gray-700">
              <div className="bg-white rounded-lg p-3 shadow">
                <p className="font-semibold">Humidity</p>
                <p>{weather.current.humidity}%</p>
              </div>

              <div className="bg-white rounded-lg p-3 shadow">
                <p className="font-semibold">Wind</p>
                <p>{weather.current.wind_kph} km/h</p>
              </div>

              <div className="bg-white rounded-lg p-3 shadow">
                <p className="font-semibold">Feels Like</p>
                <p>{weather.current.feelslike_c}°C</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Home;
