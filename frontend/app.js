
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.lang = "en-US";

let booking = {
  customerName: "",
  numberOfGuests: "",
  bookingDate: "",
  bookingTime: "",
  cuisinePreference: "",
  specialRequests: ""
};

function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(speech);
}

function listen() {
  return new Promise((resolve) => {
    recognition.start();
    recognition.onresult = (e) => resolve(e.results[0][0].transcript);
  });
}

async function startAgent() {
  speak("Hello! Welcome to Smart Dine. Can I know your name?");
  booking.customerName = await listen();

  speak(`Hi ${booking.customerName}! How many guests are joining?`);
  booking.numberOfGuests = await listen();

  speak("What date would you like to book?");
  booking.bookingDate = await listen();

  speak("At what time?");
  booking.bookingTime = await listen();

  speak("What cuisine do you prefer? Italian, Indian, Chinese?");
  booking.cuisinePreference = await listen();

  speak("Any special requests?");
  booking.specialRequests = await listen();

  const res = await fetch("http://localhost:4000/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking)
  });

  const data = await res.json();

  speak(
    `Your table is booked! ${data.booking.weatherInfo.message} Seating preference is ${data.booking.seatingPreference}.`
  );
}
