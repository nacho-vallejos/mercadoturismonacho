/**
 * Helper para construir URLs de imágenes desde el backend
 */

import { BASE_URL } from '../config/api.config.js';

/**
 * Convierte una ruta de imagen relativa a URL completa
 * @param {string|undefined} imagePath - Ruta relativa de la imagen (ej: "/uploads/imagen.jpg")
 * @returns {string|null} URL completa o null si no hay imagen
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;

  // Si ya es una URL completa, devolverla tal cual
  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:")
  ) {
    return imagePath;
  }

  // Construir URL completa
  // Asegurar que la ruta empiece con /
  const path = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${BASE_URL}${path}`;
};

/**
 * Convierte array de rutas de imágenes a URLs completas
 * @param {Array<string>|undefined} imagePaths - Array de rutas relativas
 * @returns {Array<string>} Array de URLs completas
 */
export const getImageUrls = (imagePaths) => {
  if (!imagePaths || !Array.isArray(imagePaths)) return [];
  return imagePaths.map(getImageUrl).filter((url) => url !== null);
};

/**
 * Obtiene la primera imagen de un array o una imagen individual
 * @param {Array<string>|string|undefined} images - Array de rutas, ruta única, o JSON string
 * @returns {string|null} URL completa de la primera imagen o null
 */
export const getFirstImageUrl = (images) => {
  if (!images) return null;

  // Si es una cadena que parece ser JSON, intentar parsearla
  if (typeof images === 'string') {
    try {
      const parsed = JSON.parse(images);
      
      // Si es un array de objetos con propiedad 'url'
      if (Array.isArray(parsed)) {
        if (parsed.length > 0) {
          // Si el primer elemento es un objeto con propiedad 'url'
          if (typeof parsed[0] === 'object' && parsed[0].url) {
            return getImageUrl(parsed[0].url);
          }
          // Si es una cadena simple
          if (typeof parsed[0] === 'string') {
            return getImageUrl(parsed[0]);
          }
        }
        return null;
      }
      
      // Si es un objeto con propiedad 'url'
      if (typeof parsed === 'object' && parsed.url) {
        return getImageUrl(parsed.url);
      }
    } catch (e) {
      // Si no es JSON válido, tratar como URL simple
      return getImageUrl(images);
    }
  }

  if (Array.isArray(images)) {
    if (images.length > 0) {
      // Si el primer elemento es un objeto con propiedad 'url'
      if (typeof images[0] === 'object' && images[0].url) {
        return getImageUrl(images[0].url);
      }
      // Si es una cadena simple
      if (typeof images[0] === 'string') {
        return getImageUrl(images[0]);
      }
    }
    return null;
  }

  return getImageUrl(images);
};
