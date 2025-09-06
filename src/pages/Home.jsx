// pages/Home.jsx
import Navbar from "../components/Navbar";
import FilterAside from "../components/FilterAside";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { useProductFilter } from "../hooks/useProductFilter";

export default function Home() {
  const apiUrl = "https://fakestoreapi.com/products";
  const {
    filteredProducts,
    searchQuery,
    category,
    price,
    isLoading,
    handleQuery,
    handleSelect,
    handlePrice,
    resetFilters
  } = useProductFilter(apiUrl);

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <div className="text-center space-y-4 mt-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Descubre nuestros productos
          </h1>
          <p className="text-2xl font-medium text-gray-600">
            Encuentra los mejores productos al mejor precio del mercado
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <FilterAside
            handleSelect={handleSelect}
            category={category}
            handleQuery={handleQuery}
            handlePrice={handlePrice}
            searchQuery={searchQuery}
            price={price}
            onResetFilters={resetFilters}
          />
          
          <div className="w-full mt-10">
            {isLoading ? (
              <div className="lg:grid md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500">No se encontraron productos con los filtros aplicados.</p>
                <button 
                  onClick={resetFilters}
                  className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="lg:grid md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard product={product} key={product.id} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}