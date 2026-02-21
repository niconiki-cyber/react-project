import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function App() {
  const [pets, setPets] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    async function fetchPets() {
      const res = await fetch(
        "https://6996c1207d17864365752ee4.mockapi.io/api/v1/pets"
      );
      const data = await res.json();
      setPets(data);
    }

    fetchPets();
  }, []);

  const displayedPets = showAll ? pets : pets.slice(0, 8);

  return (
    <div className="bg-gray-100 min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">

     
        <div className="flex justify-between items-center mb-12">
          <div>
            <p className="font-medium text-md">Whats new?</p>
            <h1 className="text-3xl font-bold text-[#003459]">
              Take A Look At Some Of Our Pets
            </h1>
          </div>

          <button
            onClick={() => setShowAll(!showAll)}
            className="border border-gray-800 px-6 py-2 rounded-full hover:bg-gray-800 hover:text-white transition"
          >
            {showAll ? "View less " : "View more >"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {displayedPets.map((pet) => (
            <ProductCard key={pet.id} pet={pet} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;