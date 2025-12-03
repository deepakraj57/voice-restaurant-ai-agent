
import axios from "axios";

export const getWeather = async (date) => {
  const API_KEY = "YOUR_OPENWEATHERMAP_KEY";

  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=Chennai&appid=${API_KEY}`
  );

  const condition = res.data.weather[0].main.toLowerCase();

  return {
    condition,
    message:
      condition.includes("rain")
        ? "It might rain — indoor seating recommended."
        : "Weather looks clear — outdoor seating is a great option!"
  };
};
