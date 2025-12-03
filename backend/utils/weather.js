
import axios from "axios";

export const getWeather = async (date) => {
  const API_KEY = "51cf5a0a289f4d80be88de54dc23678b";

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
