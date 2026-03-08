import { func } from "prop-types";
import { useState } from "react";

function App() {
  return (
    <div className="bg-black px-10 md:w-1/2 md:flex md:justify-center md:flex-col md:mx-auto mt-10 mx-4 rounded-md">
      <Header />
      <Hero />
    </div>
  );
}
export default App;
const rooms = [
  {
    id: 1,
    name: "Deluxe Ocean View",
    description: "Beautiful room with ocean view and modern facilities.",
    image: "/assets/room1.jpg",
    pricePerNight: 120,
    nights: 0,
    totalPrice: 0,
    capacity: 2,
    rating: 5,
    reviews: 120,
    amenities: ["wifi", "tv", "air conditioning", "breakfast"],
    available: true,
    selected: false,
  },
  {
    id: 2,
    name: "Luxury Suite",
    description: "Luxury suite with private balcony and premium services.",
    image: "/assets/room2.jpg",
    pricePerNight: 250,
    nights: 0,
    totalPrice: 0,
    capacity: 4,
    rating: 5,
    reviews: 98,
    amenities: [
      "wifi",
      "tv",
      "air conditioning",
      "pool",
      "breakfast",
      "jacuzzi",
    ],
    available: false,
    selected: false,
  },
  {
    id: 3,
    name: "Standard Room",
    description: "Comfortable room with essential facilities.",
    image: "/assets/room3.jpg",
    pricePerNight: 80,
    nights: 0,
    totalPrice: 0,
    capacity: 2,
    rating: 3,
    reviews: 210,
    amenities: ["wifi", "tv"],
    available: true,
    selected: false,
  },
  {
    id: 4,
    name: "Family Room",
    description: "Spacious room suitable for families.",
    image: "/assets/room4.jpg",
    pricePerNight: 180,
    nights: 0,
    totalPrice: 0,
    capacity: 5,
    rating: 2,
    reviews: 76,
    amenities: ["wifi", "tv", "air conditioning", "kitchen"],
    available: true,
    selected: false,
  },
  {
    id: 5,
    name: "Presidential Suite",
    description: "Premium suite with exclusive services and luxury design.",
    image: "/assets/room5.jpg",
    pricePerNight: 500,
    nights: 0,
    totalPrice: 0,
    capacity: 6,
    rating: 5,
    reviews: 45,
    amenities: [
      "wifi",
      "tv",
      "air conditioning",
      "pool",
      "spa",
      "breakfast",
      "butler",
    ],
    available: true,
    selected: false,
  },
];
function Header() {
  return (
    <div className=" py-5 flex flex-row justify-between">
      <div className="text-white flex flex-row ">
        <div className="w-[40px] h-[40px] rounded-full bg-white mr-3">
          <img></img>
        </div>
        <div>
          <h5>Welcome Back!</h5>
          <p>Darlene Robertson</p>
        </div>
      </div>
      <div className="flex flex-row">
        <div className=" w-[40px] h-[40px] rounded-full bg-white mr-2"></div>
        <div className=" w-[40px] h-[40px] rounded-full bg-white mr-2"></div>
      </div>
    </div>
  );
}
function Hero() {
  const [room, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [capacity, setCapacity] = useState("");

  let filter = rooms.filter((room) => {
    if (!capacity) return true;
    return room.capacity === Number(capacity);
  });
  {
    room && <RoomCard room={room} setRooms={setRooms} />;
  }
  function HandleClose() {
    setSelectedRoom(null);
  }

  return (
    <div>
      <h1 className=" text-white text-left text-2xl ">
        Discover a hotel hat interseted you
      </h1>
      <input
        type="text"
        placeholder="Search hotel's rooms"
        className="text-gray-600 bg-gray-900 w-full px-2 py-1 my-3 text-sm rounded-sm"
        value={capacity}
        onChange={(e) => setCapacity(e.target.value)}
      />

      <div className="text-white  ">
        {filter.length ? (
          filter.map((room) => (
            <div
              key={room.id}
              className="bg-gray-800 text-white p-4 rounded-md mb-4 "
            >
              <div>
                <img
                  src={room.image}
                  className="rounded-b-full w-full h-[250px] md:h-[400px]"
                />
              </div>
              <div className="w-full px-2 my-3 flex flex-col justify-center text-left">
                <h2>{room.name}</h2>
                <div className="flex flex-row">
                  <span className="mr-4">Room Number:</span>
                  <p>{room.id}</p>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-3">Description:</p>
                  {room.description}
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> Price:</p>
                  <span>{room.pricePerNight} USD per night</span>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> capacity:</p>
                  <span>{room.capacity}</span>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> Rating:</p>
                  <div>
                    {Array.from({ length: room.rating }).map((x, i) => (
                      <span key={i} className="text-yellow-500">
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> OverWiew:</p>
                  <span>{room.reviews}</span>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> Amenities:</p>
                  <span className="capitalize">
                    {room.amenities.join(", ")}
                  </span>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> Available:</p>
                  <span>{room.available ? "Yes" : "No"}</span>
                </div>
                <div className="flex flex-row ">
                  <p className="mr-4"> Selected:</p>
                  <span>{room.selected ? "Yes" : "No"}</span>
                </div>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded-md my-3 hover:bg-blue-600 transition-colors duration-300"
                  onClick={() => setSelectedRoom(room)}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400">No rooms found</p>
        )}
      </div>
      {selectedRoom && (
        <RoomCard
          room={selectedRoom}
          setRoom={setSelectedRoom}
          HandleClose={HandleClose}
        />
      )}
    </div>
  );
}
function RoomCard({ room, setRooms, HandleClose }) {
  const [date, setDate] = useState(null);
  const [out, setOut] = useState(null);
  function handleBook(room) {
    if (room.available === true) {
      {
        if (room.nights === 0) {
          const checkInDate = new Date(date);
          const checkOutDate = new Date(out);
          const timeDiff = checkOutDate.getTime() - checkInDate.getTime();
          const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
          room.nights = nights;
        } else {
          alert(
            "Please select check-in and check-out dates to calculate the total price.",
          );
        }
      }
      alert(`You have booked the ${room.name} successfully!`);

      if (room.selected === false) {
        room.selected = true;
      }
    } else {
      alert("Sorry, this room is not available for booking.");
    }
  }
  return (
    <div className="absolute bg-white p-4 rounded-md top-20 left-0 w-full h-[400px] flex flex-col justify-center items-center">
      <form>
        <label>Your Name:</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="border border-gray-300 rounded-md px-2 py-1 w-full"
        />

        <label>Check-in Date:</label>
        <input
          type="date"
          className="border border-gray-300 rounded-md px-2 py-1 w-full"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <label>Check-out Date:</label>
        <input
          type="date"
          className="border border-gray-300 rounded-md px-2 py-1 w-full"
          value={out}
          onChange={(e) => setOut(e.target.value)}
        />
        <label>Number of Selected Rooms:</label>
        <input
          type="number"
          min="1"
          className="border border-gray-300 rounded-md px-2 py-1 w-full"
        />
        <label>Total Price :</label>
        <input
          type="text"
          placeholder="Total price will be calculated"
          className="border border-gray-300 rounded-md px-2 py-1 w-full"
        />
        <div className="flex flex-row justify-between">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md mt-3 hover:bg-blue-600 transition-colors duration-300"
            onClick={() => handleBook(room)}
          >
            Book Now
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md mt-3 hover:bg-red-600 transition-colors duration-300"
            onClick={() => HandleClose(room)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
