import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="group hover:shadow-xl transition-all duration-300 bg-white rounded-xl overflow-hidden border border-gray-200">
      <div className="w-[150px] h-[150px] mx-auto mb-4 flex items-center justify-center rounded-lg overflow-hidden">
        <img
          className="object-contain group-hover:scale-110 transition-transform duration-300 max-h-full max-w-full p-2"
          src={product.image}
          alt={`Product Image of ${product.title}`}
        />
      </div>

      <div className="mt-4">
        <div className="bg-blue-500 px-2 py-1 rounded-lg text-[12px] mb-4 w-[100px] ml-4 text-white font-medium text-center">
          <p>{product.category}</p>
        </div>

        <div className="p-4 space-y-4">
          <h2 className="text-lg text-gray-600 font-medium text-balance">
            {product.title}
          </h2>
          <p className="text-sm text-gray-600 font-medium">
            Precio:{" "}
            <span className="text-lg font-bold text-blue-500">
              ${product.price}
            </span>
          </p>
          <Link
            to={`/products/${product.id}`}
            className="block text-center bg-blue-500 hover:bg-blue-600 w-full text-white font-medium rounded-lg py-2 px-4 transition-colors duration-200 transform hover:scale-105"
          >
            Ver Detalles
          </Link>
        </div>
      </div>
    </div>
  );
}
