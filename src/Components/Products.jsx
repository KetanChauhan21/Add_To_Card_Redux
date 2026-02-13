import products from "../../product.json";
import { addItem } from "../redux/slices/cardSlices";
import { useDispatch } from "react-redux";


const Products = () => {
    const dispatch = useDispatch()
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
        >
          {/* Product Image */}
          <div className="h-56 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-800 truncate">
              {product.name}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Category: {product.category}
            </p>

            <div className="flex items-center justify-between mt-3">
              <span className="text-xl font-bold text-green-600">
                ₹{product.price}
              </span>

              <span className="text-sm bg-yellow-100 text-yellow-600 px-2 py-1 rounded-md">
                ⭐ {product.rating}
              </span>
            </div>

            <p className="text-sm text-gray-400 mt-2">
              Stock: {product.stock}
            </p>

            <button onClick={()=> dispatch(addItem({name:product.name, price:product.price}))} className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
