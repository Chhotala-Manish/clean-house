import { useState, useEffect } from "react";
import type { Service } from "../../types/services.types";
import type { BookingRequest } from "../../types/booking.types";
import { getServices } from "../../hooks/useServices";
import { useNavigate } from "react-router-dom";

const BookingForm: React.FC = () => {
  const navigate = useNavigate();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState<BookingRequest>({
    name: "",
    phone: "",
    address: "",
    serviceId: "", // ✅ FIXED
    date: "",
    time: "",
    duration: 1,
    totalPrice: 0,
  });

  // Fetch services
  useEffect(() => {
    getServices().then(setServices);
  }, []);

  // Calculate total price
  useEffect(() => {
    const selected = services.find((s) => s.id === Number(form.serviceId));

    if (selected && form.duration > 0) {
      setForm((prev) => ({
        ...prev,
        totalPrice: selected.pricePerHour * prev.duration,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        totalPrice: 0,
      }));
    }
  }, [form.serviceId, form.duration, services]);

  // Validation
  const validate = () => {
    if (!form.name || !form.phone || !form.address) {
      return "All fields are required";
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      return "Enter valid 10-digit phone number";
    }

    if (!form.serviceId) {
      return "Please select a service";
    }

    if (!form.date || !form.time) {
      return "Please select date and time";
    }

    if (form.duration <= 0) {
      return "Duration must be greater than 0";
    }

    const selectedDate = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return "Date cannot be in the past";
    }

    return null;
  };

  // Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setLoading(true);

    // simulate delay
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
    }, 800);
  };

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-12 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-3">Book Your Cleaning Service</h1>
        <p className="opacity-90">Simple, fast, and hassle-free booking</p>
      </section>

      {/* Main Layout */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border rounded-2xl p-8 shadow-sm space-y-5"
        >
          <h2 className="text-xl font-semibold">Customer Details</h2>

          {/* Name */}
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-600">Phone</label>
            <input
              type="tel"
              className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          {/* Address */}
          <div>
            <label className="text-sm text-gray-600">Address</label>
            <input
              type="text"
              className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>

          {/* Service */}
          <div>
            <label className="text-sm text-gray-600">Service</label>
            <select
              className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.serviceId}
              onChange={(e) =>
                setForm({
                  ...form,
                  serviceId: e.target.value ? Number(e.target.value) : "",
                })
              }
            >
              <option value="">Select Service</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date + Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Date</label>
              <input
                type="date"
                className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Time</label>
              <input
                type="time"
                className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="text-sm text-gray-600">Duration (hours)</label>
            <input
              type="number"
              min={1}
              className="w-full border mt-1 border-gray-300 rounded-lg px-3 py-2"
              value={form.duration}
              onChange={(e) =>
                setForm({
                  ...form,
                  duration: Number(e.target.value),
                })
              }
            />
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Submit */}
          <button
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            {loading ? "Processing..." : "Confirm Booking"}
          </button>
        </form>

        {/* SUMMARY */}
        <div className="bg-white border rounded-2xl p-8 shadow-sm space-y-4 sticky top-24">
          <h2 className="text-xl font-semibold">Booking Summary</h2>

          <div className="flex justify-between text-sm text-gray-600">
            <span>Service</span>
            <span>
              {services.find((s: any) => s.id === form.serviceId)?.name || "-"}
            </span>
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <span>Date</span>
            <span>{form.date || "-"}</span>
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <span>Time</span>
            <span>{form.time || "-"}</span>
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <span>Duration</span>
            <span>{form.duration} hrs</span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-blue-600">₹{form.totalPrice}</span>
          </div>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center shadow-xl max-w-sm w-full">
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Booking Confirmed 🎉
            </h2>

            <p className="text-gray-600 mb-6">
              Your cleaning service has been successfully booked.
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Go to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
