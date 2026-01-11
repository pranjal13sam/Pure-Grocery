import { useState } from "react";
import { MapPin } from "lucide-react";

const DeliveryTime = () => {
  const [location, setLocation] = useState("Select your location");
  const [open, setOpen] = useState(false);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Your browser does not support geolocation.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        // Reverse Geocode API
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
        );
        const data = await res.json();
        const address = data.address;

        const street = address.road || address.street || "";
        const house = address.house_number || "";
        const area =
          address.suburb ||
          address.neighbourhood ||
          address.village ||
          address.town ||
          "";
        const city =
          address.city ||
          address.town ||
          address.village ||
          address.county ||
          "";
        const state = address.state || "";
        const pincode = address.postcode || "";

        const formatted = [
          house && street ? `${house} ${street}` : street,
          area,
          city,
          state,
          pincode,
        ]
          .filter(Boolean)
          .join(", ");

        setLocation(formatted);
        setOpen(false);
      },
      () => {
        alert("Failed to detect location. Please allow permission.");
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <>
      {/* Navbar Display */}
      <div
        className="hidden md:flex flex-col leading-tight cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <div className="flex items-center gap-1">
          <MapPin size={18} className="text-green-600" />
          <p className="text-sm font-semibold text-gray-700">
            Delivery in{" "}
            <span className="text-green-700 font-bold">30 minutes</span>
          </p>
        </div>

        <p className="text-xs text-gray-500 ml-5">{location}</p>
      </div>

      {/* Popup Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-1">
          <div className="bg-white p-6 rounded-xl w-[90%] max-w-md shadow-xl animate-fadeIn">
            <h2 className="text-lg font-bold mb-2">Detect your location</h2>
            <p className="text-gray-600 text-sm mb-5">
              Allow location access so we can find your exact address.
            </p>

            <button
              onClick={detectLocation}
              className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 duration-200"
            >
              Detect My Location
            </button>

            <button
              onClick={() => setOpen(false)}
              className="w-full mt-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default DeliveryTime;
