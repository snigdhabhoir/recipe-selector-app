import { useState } from "react";
import { FaUtensils, FaCocktail, FaDrumstickBite, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaStar } from "react-icons/fa";

// Category cards data
const categories = [
  {
    name: "Main Course",
    restaurant: "Flavorsome Feast",
    description: "Delicious main courses to satisfy your hunger.",
    icon: <FaUtensils size={40} />,
    color: "from-yellow-400 to-red-500",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Beverages",
    restaurant: "Sip & Savor",
    description: "Refreshing beverages to cool you down.",
    icon: <FaCocktail size={40} />,
    color: "from-blue-400 to-teal-500",
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?ixlib=rb-4.1.0&auto=format&fit=crop&w=715&q=80"
  },
  {
    name: "Starters",
    restaurant: "Nibble Nook",
    description: "Crispy and tasty starters to kick off your meal.",
    icon: <FaDrumstickBite size={40} />,
    color: "from-purple-400 to-pink-500",
    image: "https://images.unsplash.com/photo-1706650439799-d4a8894556b6?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60"
  },
];

// Sample customer reviews
const reviews = [
  { name: "Amit", rating: 5, comment: "Absolutely loved the flavors! Highly recommended." },
  { name: "Sneha", rating: 4, comment: "Great food, but the service was a bit slow." },
  { name: "Rahul", rating: 5, comment: "The main courses are top-notch. Will come again!" },
  { name: "Priya", rating: 4, comment: "Refreshing drinks and tasty starters. Loved it." },
  { name: "Karan", rating: 5, comment: "Best restaurant experience ever. Amazing taste!" },
];

function Dashboard({ navigate }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-100 to-pink-100 flex flex-col items-center justify-start p-10">

      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-6xl font-extrabold text-gradient bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 animate-pulse">
          🍽 Flavorsome Feast
        </h1>
        <p className="text-2xl text-gray-800 mt-4 italic">Where Flavour Meets Excellence!</p>
      </header>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-16">
        {categories.map((cat, idx) => (
          <div
            key={cat.name}
            onClick={() => navigate(cat.name)}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            className={`
              cursor-pointer
              bg-gradient-to-br ${cat.color} 
              rounded-3xl shadow-2xl
              overflow-hidden
              transform transition-transform duration-300 hover:scale-105 hover:shadow-4xl
            `}
          >
            <img src={cat.image} alt={cat.name} className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                {cat.icon}
                <h2 className="text-2xl font-bold text-white">{cat.name}</h2>
              </div>
              <h3 className="text-lg text-white font-semibold mb-2">{cat.restaurant}</h3>
              <p className="text-white text-sm">{cat.description}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="w-full max-w-6xl mb-16 flex flex-col md:flex-row items-center justify-center gap-6">
  {/* Image Section */}
  <div className="md:w-1/2 flex justify-center">
    <img 
      src="https://mummykitchen.in/wp-content/uploads/2025/01/paneer-crispy-scaled.jpg" 
      alt="Chef Special" 
      className="w-full h-80 object-cover rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
    />
  </div>

  {/* Text Section */}
  <div className="md:w-1/2 p-8 bg-gradient-to-br from-yellow-50 to-red-100 rounded-2xl shadow-xl flex flex-col justify-center">
    <h3 className="text-4xl font-extrabold mb-4 text-red-600">Chef's Special: Spicy Paneer Delight</h3>
    <p className="mb-6 text-lg text-gray-700 leading-relaxed">
      A rich and flavorful dish cooked to perfection with a blend of authentic Indian spices, 
      served hot and garnished with love. Experience the true taste of tradition!
    </p>
    <button className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl shadow-lg hover:scale-105 transition">
      🍴 Order Now
    </button>
  </div>
</section>



      {/* Customer Reviews */}
      <section className="w-full max-w-6xl mb-16">
        <h2 className="text-4xl font-bold mb-8 text-center text-red-600">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-gradient-to-br from-pink-100 to-yellow-100 rounded-2xl shadow-lg p-6 hover:scale-105 transform transition">
              <h3 className="text-xl font-bold mb-2 text-red-700">{rev.name}</h3>
              <div className="flex mb-2">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 mr-1" />
                ))}
              </div>
              <p className="text-gray-700 italic">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-6xl bg-gradient-to-r from-red-500 via-pink-500 to-yellow-500 rounded-2xl p-8 text-white shadow-2xl">
        <h2 className="text-3xl font-bold mb-4 text-center">About Our Restaurant</h2>
        <p className="text-center mb-6 italic text-yellow-100">“Where Flavour Meets Excellence”</p>
        <div className="flex flex-col md:flex-row justify-around gap-6 text-lg">
          <div className="flex items-center gap-2"><FaMapMarkerAlt /> 123 Foodie Lane, Mumbai, India</div>
          <div className="flex items-center gap-2"><FaPhoneAlt /> +91 9876543210</div>
          <div className="flex items-center gap-2"><FaEnvelope /> contact@flavorsomefeast.com</div>
        </div>
      </footer>

    </div>
  );
}

export default Dashboard;
