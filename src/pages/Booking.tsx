import React from "react";
import BookingForm from "../components/booking/BookingForm";

const Booking = () => {
  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-20">
        <BookingForm />
      </div>
    </main>
  );
};

export default Booking;
