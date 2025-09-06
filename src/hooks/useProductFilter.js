import { useEffect, useState } from "react";

export const useProductFilter = (apiUrl) => {
  // States
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(5);
  const [isLoading, setIsLoading] = useState(true);

  // Products Fetching
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const request = await fetch(apiUrl);
        const data = await request.json();
        setProducts(data);
        setFilteredProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      applyFilters();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, category, price, products]);

  // Filtering
  const applyFilters = () => {
    let result;
    result = products.filter((product) => {
      if (category && category !== "todos" && product.category !== category) {
        return false;
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const titleMatch = product.title.toLowerCase().includes(query);

        if (!titleMatch) {
          return false;
        }
      }

      if (product.price < price) {
        return false;
      }
      return true;
    });

    setFilteredProducts(result);
  };

  // Handlers Functions
  const handleQuery = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSelect = (value) => {
    setCategory(value);
  };

  const handlePrice = (value) => {
    setPrice(value);
  };

  const resetFilters = () => {
    setCategory("");
    setPrice(0);
    setSearchQuery("");
  };

  return {
    products,
    filteredProducts,
    searchQuery,
    category,
    price,
    isLoading,
    handleQuery,
    handleSelect,
    handlePrice,
    resetFilters,
  };
};
