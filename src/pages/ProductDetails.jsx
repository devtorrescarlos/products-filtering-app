import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Producto no encontrado</h2>
        <Link to="/" className="text-blue-500 hover:text-blue-600">Volver al inicio</Link>
      </div>
    </div>
  );


  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link 
            to="/" 
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a productos
          </Link>
        </div>


        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>

            
            <div className="space-y-6">
              {/* Categoría y favoritos */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
                  {product.category}
                </span>
                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

           
              <h1 className="text-3xl font-bold text-gray-900 leading-tight">
                {product.title}
              </h1>

          
              <div className="space-y-2">
                <p className="text-4xl font-bold text-blue-600">
                  ${product.price}
                </p>
                <p className="text-green-600 font-medium">En stock • Envío gratis</p>
              </div>

 
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">Descripción</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

     
              <div className="space-y-4 pt-4">
                <div className="flex space-x-4">
                  <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Agregar al carrito
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 transition-colors">
                    Comprar ahora
                  </button>
                </div>

         
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-sm font-bold">✓</span>
                    </div>
                    <p className="text-xs text-gray-600">Garantía 30 días</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-sm font-bold">🔄</span>
                    </div>
                    <p className="text-xs text-gray-600">Devolución gratis</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div className="max-w-6xl mx-auto mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">🚚 Envío rápido</h3>
            <p className="text-gray-600 text-sm">Recibe tu pedido en 24-48 horas</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">💳 Pago seguro</h3>
            <p className="text-gray-600 text-sm">Transacciones protegidas</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">📞 Soporte 24/7</h3>
            <p className="text-gray-600 text-sm">Ayuda cuando la necesites</p>
          </div>
        </div>
      </div>
    </div>
  );
}