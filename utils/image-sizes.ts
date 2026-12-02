/**
 * `sizes` para imágenes de cabecera a todo el ancho que llevan una capa oscura
 * encima. En celulares pide unas 2 veces el ancho de pantalla en lugar de 3:
 * con la capa no se nota la diferencia y la imagen principal pesa mucho menos.
 */
export const heroImageSizes = "(max-width: 768px) 66vw, 100vw"

/** Calidad de esas mismas imágenes de cabecera. Debe estar en `images.qualities`. */
export const heroImageQuality = 60
