import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config/api.config";
import { getFirstImageUrl } from "../utils/imageUtils";
import { FaGlobeAmericas } from "react-icons/fa";
import ServiceDetailModal from "./ServiceDetailModal";

const TIPO_LABELS = {
  paquete: "Paquete",
  alojamiento: "Alojamiento",
  auto: "Auto",
  transfer: "Transfer",
  crucero: "Crucero",
  excursion: "Excursión",
  salidaGrupal: "Salida Grupal",
  circuito: "Circuito",
  tren: "Tren",
  seguro: "Seguro",
};

export default function FeaturedCarousel() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [publicacionesDestacadas, setPublicacionesDestacadas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPublicacion, setSelectedPublicacion] = useState(null);

  // Cargar publicaciones destacadas desde la API
  useEffect(() => {
    const loadPublicacionesDestacadas = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/publicaciones-destacadas`);

        if (!response.ok) {
          throw new Error("Error al cargar publicaciones destacadas");
        }

        const data = await response.json();
        setPublicacionesDestacadas(data.publicaciones || []);
      } catch (error) {
        console.error("Error loading featured publications:", error);
        setPublicacionesDestacadas([]);
      } finally {
        setLoading(false);
      }
    };

    loadPublicacionesDestacadas();
  }, []);

  // Rotación automática cada 2 segundos
  useEffect(() => {
    // No rotar si no hay publicaciones reales o está en hover
    if (isHovered || publicacionesDestacadas.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        // Cuando llegamos al final, volvemos al principio
        const maxIndex = Math.max(0, publicacionesDestacadas.length - 4);
        if (prev >= maxIndex) {
          return 0;
        }
        return prev + 1;
      });
    }, 2000); // Rotación cada 2 segundos para dinamismo

    return () => clearInterval(interval);
  }, [isHovered, publicacionesDestacadas.length]);

  // Obtener las 4 cards visibles actuales + fallbacks si es necesario
  const getVisibleCards = () => {
    const visible = [];
    const maxVisible = 4;

    for (let i = 0; i < maxVisible; i++) {
      if (i < publicacionesDestacadas.length) {
        const index = (currentIndex + i) % publicacionesDestacadas.length;
        visible.push(publicacionesDestacadas[index]);
      } else {
        // Agregar fallback para espacios vacíos
        visible.push({
          id: `fallback-${i}`,
          isFallback: true,
          nombre: "Publicá tu Agencia aquí",
          descripcion: "Contactanos para destacar tus ofertas",
        });
      }
    }
    return visible;
  };

  const handleCardClick = (publicacion) => {
    setSelectedPublicacion(publicacion);
    setShowModal(true);
  };

  const formatPrice = (price, currency) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const visibleCards = getVisibleCards();

  // No renderizar si está cargando
  if (loading) {
    return (
      <section className="relative py-20 overflow-hidden bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
            <p className="text-gray-600 mt-4">Cargando ofertas destacadas...</p>
          </div>
        </div>
      </section>
    );
  }

  // Si no hay publicaciones, mostrar solo fallbacks
  const hasPublications = publicacionesDestacadas.length > 0;

  return (
    <section className="relative py-20 overflow-hidden bg-white">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            {hasPublications ? "Ofertas Destacadas" : "Próximamente - Ofertas Destacadas"}
          </h2>
          <p className="text-lg text-gray-600">
            {hasPublications 
              ? "Las mejores propuestas de nuestras agencias asociadas"
              : "Aquí verás las mejores ofertas de nuestras agencias asociadas"
            }
          </p>
        </div>

        {/* Carrusel */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCards.map((publicacion, idx) => {
              const imageUrl = getFirstImageUrl(publicacion.imagenes);
              const categoryLabel =
                TIPO_LABELS[publicacion.tipo] || publicacion.tipo;
              const agencyName = publicacion.vendedor?.nombre || publicacion.User?.empresaNombre || "Agencia";
              const agencyLogo = publicacion.vendedor?.logo || publicacion.User?.logo;

              return (
                <div
                  key={`${publicacion.id}-${currentIndex}-${idx}`}
                  className="animate-fade-in cursor-pointer"
                  onClick={() => !publicacion.isFallback && handleCardClick(publicacion)}
                >
                  {/* Card */}
                  <div className={`group relative h-[420px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] ${
                    publicacion.isFallback ? 'border-2 border-dashed border-gray-300 bg-gradient-to-br from-blue-50 to-primary/10' : ''
                  }`}>
                    {/* Imagen de fondo */}
                    {!publicacion.isFallback && (
                      <div className="absolute inset-0">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={publicacion.nombre}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                            <FaGlobeAmericas className="text-6xl text-white" />
                          </div>
                        )}
                        {/* Overlay gradiente oscuro */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
                      </div>
                    )}

                    {/* Fallback */}
                    {publicacion.isFallback && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-6">
                          <svg className="w-20 h-20 mx-auto mb-4 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          <h3 className="text-xl font-bold text-gray-700 mb-2">{publicacion.nombre}</h3>
                          <p className="text-sm text-gray-500">{publicacion.descripcion}</p>
                        </div>
                      </div>
                    )}

                    {/* Contenido */}
                    {!publicacion.isFallback && (
                      <div className="relative h-full flex flex-col justify-between p-6">
                        {/* Logo de la Agencia - Esquina superior derecha */}
                        <div className="flex justify-end">
                          <div className="bg-white rounded-2xl shadow-lg px-4 py-3 transform transition-transform group-hover:scale-105">
                            {agencyLogo ? (
                              <img
                                src={agencyLogo}
                                alt={agencyName}
                                className="h-8 w-auto max-w-[100px] object-contain"
                                title={agencyName}
                              />
                            ) : (
                              <span
                                className="text-xs font-bold text-gray-700"
                                title={agencyName}
                              >
                                {agencyName}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Información inferior */}
                        <div className="space-y-3">
                          {/* Título */}
                          <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">
                            {publicacion.nombre}
                          </h3>
                          
                          {/* Ubicación */}
                          {publicacion.destino && (
                            <div className="flex items-center text-white text-sm mb-3">
                              <svg
                                className="w-4 h-4 mr-1.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>{publicacion.destino}</span>
                            </div>
                          )}

                          {/* Precio destacado */}
                          {publicacion.precio && (
                            <div className="bg-primary rounded-xl px-5 py-3 inline-block">
                              <div className="text-white/90 text-xs font-medium mb-1">
                                Desde
                              </div>
                              <div className="text-white text-3xl font-bold">
                                {formatPrice(
                                  parseFloat(publicacion.precio),
                                  "ARS",
                                )}
                              </div>
                              <div className="text-white/90 text-xs mt-1">
                                por persona
                              </div>
                            </div>
                          )}

                          {/* Badges */}
                          <div className="flex gap-2 flex-wrap">
                            <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 text-gray-700">
                              <svg
                                className="w-3.5 h-3.5 mr-1.5"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                                <path
                                  fillRule="evenodd"
                                  d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {categoryLabel}
                            </span>
                            <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-green text-white">
                              <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              Disponible
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Hover overlay - removido para coincidir con el diseño */}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Indicadores de progreso */}
          {hasPublications && publicacionesDestacadas.length > 4 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({
                length: Math.min(Math.ceil(publicacionesDestacadas.length / 4), 8),
              }).map((_, idx) => {
                const isActive = idx === Math.floor(currentIndex / 4);

                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx * 4)}
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-10 h-3 bg-primary"
                        : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Ir a página ${idx + 1}`}
                    title={`Ver grupo ${idx + 1}`}
                  />
                );
              })}
            </div>
          )}

          {/* Controles de navegación */}
          {hasPublications && publicacionesDestacadas.length > 4 && (
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={() =>
                  setCurrentIndex((prev) => {
                    const maxIndex = Math.max(
                      0,
                      publicacionesDestacadas.length - 4,
                    );
                    return prev === 0 ? maxIndex : Math.max(0, prev - 1);
                  })
                }
                className="p-3 rounded-full bg-white border-2 border-gray-200 hover:border-primary hover:bg-primary hover:text-white text-gray-700 transition-all shadow-sm"
                aria-label="Anterior"
                title="Ver publicaciones anteriores"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() =>
                  setCurrentIndex((prev) => {
                    const maxIndex = Math.max(
                      0,
                      publicacionesDestacadas.length - 4,
                    );
                    return prev >= maxIndex ? 0 : Math.min(maxIndex, prev + 1);
                  })
                }
                className="p-3 rounded-full bg-white border-2 border-gray-200 hover:border-primary hover:bg-primary hover:text-white text-gray-700 transition-all shadow-sm"
                aria-label="Siguiente"
                title="Ver publicaciones siguientes"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}

          {/* CTA Ver todas las ofertas */}
          {hasPublications && (
            <div className="text-center mt-12">
              <button
                onClick={() => navigate("/ofertas-destacadas")}
                className="inline-flex items-center gap-3 px-10 py-4 bg-primary hover:bg-primary-dark text-white text-lg font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-xl transform hover:scale-105"
              >
                Ver todas las ofertas
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
