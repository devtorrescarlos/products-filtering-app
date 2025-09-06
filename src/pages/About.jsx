import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Sobre Nosotros
          </h1>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
          <p className="text-gray-600 text-lg leading-relaxed text-center">
            Somos una tienda comprometida con ofrecer los mejores productos a
            precios justos. Creemos en la simplicidad, la calidad y el servicio
            al cliente excepcional.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed text-center">
            Cada producto en nuestro catálogo ha sido cuidadosamente
            seleccionado para asegurar que cumpla con nuestros estándares de
            calidad y valor.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-8 text-center">
          <div>
            <div className="text-2xl mb-2">⭐</div>
            <p className="text-sm text-gray-600">Calidad</p>
          </div>
          <div>
            <div className="text-2xl mb-2">🤝</div>
            <p className="text-sm text-gray-600">Confianza</p>
          </div>
          <div>
            <div className="text-2xl mb-2">⚡</div>
            <p className="text-sm text-gray-600">Rápido</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/" className="text-blue-500 hover:text-blue-600 underline">
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
