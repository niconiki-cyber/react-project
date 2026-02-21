function ProductCard({ pet }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-2">

    
      <div className=" overflow-hidden">
        <img
          src={pet.avatar} 
          alt={pet.name}
          className="w-full h-64 object-cover"
        />
      </div>

      
      <div className="m-2">
        <h3 className="font-semibold text-lg text-gray-800">
          {pet.code} {pet.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Gene: {pet.gender} &nbsp; • &nbsp; Age: {pet.age} months
        </p>

        <p className="font-bold text-gray-900 mt-1 mb-5">
          {Number(pet.price).toLocaleString()} VND
        </p>
      </div>
    </div>
  );
}

export default ProductCard;