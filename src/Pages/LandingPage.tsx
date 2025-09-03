import React, { useState, useEffect } from "react";
import { useFetchServices } from "../Hooks/service/useFetchServices";
import { useFetchServiceTypes } from "../Hooks/service/useFetchServiceTypes";
import { useFetchSuppliers } from "../Hooks/service/useFetchSuppliers";
import type { ServiceAllDataDto } from "../Types/Services";

const heroImages = [
  "https://localhost:7064/uploads/banner-1.jpg",
  "https://localhost:7064/uploads/data1.jpg",
  "https://localhost:7064/uploads/data2.jpg",
  "https://localhost:7064/uploads/data3.webp",
];

const LandingPage = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { services, loading: servicesLoading, error: servicesError } =
    useFetchServices();
  const { types, loading: typesLoading, error: typesError } =
    useFetchServiceTypes();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % heroImages.length
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const allReviews = services.flatMap((s) => s.reviews || []);

  if (servicesLoading || typesLoading ) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl font-semibold text-gray-700">
          Cargando datos...
        </p>
      </div>
    );
  }

  if (servicesError || typesError ) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl font-semibold text-red-500">
          Error al cargar los datos:{" "}
          {servicesError || typesError }
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white text-gray-800 font-sans leading-relaxed">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&display=swap');
          .font-montserrat {
            font-family: 'Montserrat', sans-serif;
          }
          .hero-bg {
            background-size: cover;
            background-position: center;
            transition: background-image 1s ease-in-out;
          }
        `}
      </style>

      <main>
        {/* Hero */}
        <section
          className="hero-bg relative min-h-screen flex items-center justify-center text-white text-center p-6"
          style={{
            backgroundImage: `url('${heroImages[currentImageIndex]}')`,
          }}
        >
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="z-10 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 font-montserrat tracking-tight">
              Explora la belleza natural de Tarija
            </h1>
            <p className="text-lg md:text-xl font-light mb-8">
              Paquetes de viaje únicos diseñados para conectar con la naturaleza
              y la cultura local.
            </p>
            <a
              href="/login"
              className="inline-block bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-emerald-700 transition-colors transform hover:scale-105"
            >
              ¡Inicia Sesión!
            </a>
          </div>
        </section>

        {/* Servicios */}
        <section id="projects" className="py-20 px-6 bg-gray-100">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 text-emerald-600">
              Servicios Destacados
            </h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
              Descubre las experiencias que hemos creado para nuestros clientes
              en los rincones más mágicos de Tarija.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 text-left"
                >
                  <img
                    src={
                      service.photos?.[0]?.url ||
                      "https://via.placeholder.com/600x400.png?text=Sin+Foto"
                    }
                    alt={service.name}
                    className="rounded-lg mb-4 w-full h-48 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-2 font-montserrat text-gray-700">
                    {service.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                    {service.description || "Sin descripción."}
                  </p>
                  <div className="flex items-center space-x-2 text-sm text-gray-500 mb-1">
                    <span className="font-semibold">Tipo:</span>
                    <span>
                      {service.tourServiceType?.name || "No definido"}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span className="font-semibold">Proveedor:</span>
                    <span>{service.supplier?.name || "No definido"}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiénes Somos */}
        <section id="about" className="py-20 px-6">
          <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 text-emerald-600">
                Tu socio en viajes en Tarija
              </h2>
              <p className="text-gray-600 mb-4">
                Somos un equipo apasionado por los viajes y la aventura en
                nuestra querida Tarija. Nuestro objetivo es crear experiencias
                únicas y memorables, cuidando cada detalle para que tu única
                preocupación sea disfrutar.
              </p>
              <p className="text-gray-600">
                Nos enfocamos en el turismo sostenible y el respeto por las
                comunidades locales y el medio ambiente tarijeño.
              </p>
            </div>
            <div>
              <img
                src="https://localhost:7064/uploads/banner-1.jpg"
                alt="Equipo de Viajes"
                className="rounded-xl shadow-lg w-full h-auto"
                height={20}
              />
            </div>
          </div>
        </section>

        {/* Reseñas */}
        <section id="testimonials" className="py-20 px-6 bg-gray-100">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-12 text-emerald-600">
              Lo que dicen nuestros clientes
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {allReviews.slice(0, 3).map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
                >
                  <p className="text-gray-600 italic mb-4">
                    “{review.comment || "Sin reseña."}”
                  </p>
                  <p className="font-semibold text-gray-700">
                    {review.user?.name || "Anónimo"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contact" className="py-20 px-6 text-center">
          <div className="container mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 text-emerald-600">
              ¿Listo para tu próxima aventura?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Contáctanos hoy para planificar tu viaje a medida. Estaremos
              encantados de ayudarte a crear recuerdos inolvidables en Tarija.
            </p>
            <a
              href="/login"
              className="inline-block bg-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-emerald-700 transition-colors transform hover:scale-105"
            >
              ¡Inicia Sesión!
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-12 px-6">
        <div className="container mx-auto text-center md:text-left">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Tarija Travels</h3>
              <p className="text-sm">
                Tu socio ideal para viajes inolvidables en el sur de Bolivia.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#projects"
                    className="hover:text-white transition-colors"
                  >
                    Proyectos
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-white transition-colors"
                  >
                    Nosotros
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="hover:text-white transition-colors"
                  >
                    Testimonios
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Síguenos</h4>
              <div className="flex justify-center md:justify-start space-x-4">
                <a
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.254.148 4.773 1.649 4.978 4.959.108 1.637.111 2.062.111 5.378 0 3.315-.003 3.739-.111 5.378-.205 3.309-1.724 4.81-4.978 4.958-1.267.058-1.647.07-4.85.07-3.204 0-3.584-.012-4.85-.07-3.254-.148-4.773-1.649-4.978-4.958-.108-1.637-.111-2.062-.111-5.378 0-3.315.003-3.739.111-5.378.205-3.309 1.724-4.81 4.978-4.958 1.267-.058 1.647-.07 4.85-.07zm0-2.163c-3.364 0-3.784.013-5.118.077-4.498.205-7.306 3.013-7.51 7.51-.064 1.334-.077 1.754-.077 5.118s.013 3.784.077 5.118c.205 4.498 3.013 7.306 7.51 7.51 1.334.064 1.754.077 5.118.077s3.784-.013 5.118-.077c4.498-.205 7.306-3.013 7.51-7.51.064-1.334.077-1.754.077-5.118s-.013-3.784-.077-5.118c-.205-4.498-3.013-7.306-7.51-7.51-1.334-.064-1.754-.077-5.118-.077zM12 5.838c-3.462 0-6.262 2.8-6.262 6.262s2.8 6.262 6.262 6.262 6.262-2.8 6.262-6.262-2.8-6.262-6.262-6.262zm0 10.384c-2.274 0-4.122-1.848-4.122-4.122s1.848-4.122 4.122-4.122 4.122 1.848 4.122 4.122-1.848 4.122-4.122 4.122zm6.406-11.845c-.868 0-1.572.704-1.572 1.572s.704 1.572 1.572 1.572 1.572-.704 1.572-1.572-.704-1.572-1.572-1.572z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500 mt-8">
            &copy; 2024 Tarija Travels. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
