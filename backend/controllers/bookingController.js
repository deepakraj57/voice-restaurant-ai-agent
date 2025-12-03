
import Booking from "../models/Booking.js";
import { getWeather } from "../utils/weather.js";

export const createBooking = async (req, res) => {
  try {
    const {
      customerName,
      numberOfGuests,
      bookingDate,
      bookingTime,
      cuisinePreference,
      specialRequests
    } = req.body;

    const weather = await getWeather(bookingDate);

    const seatingPreference = weather.condition.includes("rain")
      ? "indoor"
      : "outdoor";

    const booking = await Booking.create({
      customerName,
      numberOfGuests,
      bookingDate,
      bookingTime,
      cuisinePreference,
      specialRequests,
      weatherInfo: weather,
      seatingPreference
    });

    res.status(200).json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBookings = async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
};

export const getBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  res.json(booking);
};

export const deleteBooking = async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted" });
};
