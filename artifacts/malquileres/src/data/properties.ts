export interface Property {
  images: string[];
  name: string;
  location: string;
  price: string;
  priceSuffix: string;
  beds: number;
  baths: number;
  sqft?: number;
  guests?: number;
  amenities?: string[];
  description?: string;
  propertyId?: string;
}

export const temporalProps: Property[] = [
  {
    images: [
      "/images/centrico-living.jpg",
      "/images/centrico-dormitorio.jpg",
      "/images/centrico-cocina.jpg",
      "/images/centrico-bano1.jpg",
      "/images/centrico-cochera.jpg",
      "/images/centrico-bano2.jpg",
    ],
    name: "Departamento Centrico",
    location: "Jesus Maria, Cordoba, Argentina",
    price: "$130.000",
    priceSuffix: "ARS / noche",
    beds: 2,
    baths: 1,
    guests: 4,
    amenities: ["Cochera", "Vista al rio", "Cocina completa", "Aire acondicionado"],
    description: "A 3 cuadras del Anfiteatro Jose Hernandez",
    propertyId: "departamento-centrico",
  },
];

export const anualProps: Property[] = [];

export const ventaProps: Property[] = [
  {
    images: [
      "/images/centro-fachada.jpg",
      "/images/centro-exterior2.jpg",
      "/images/centro-dormitorio1.jpg",
      "/images/centro-dormitorio2.jpg",
      "/images/centro-armarios.jpg",
      "/images/centro-bano.jpg",
      "/images/centro-cocina.jpg",
      "/images/centro-patio.jpg",
      "/images/centro-humedad.jpg",
      "/images/centro-cochera.jpg",
    ],
    name: "Departamento en el centro",
    location: "Jesús María, Córdoba, Argentina",
    price: "U$D 60.000",
    priceSuffix: "venta",
    beds: 2,
    baths: 1,
    amenities: ["Cochera cerrada", "Patio", "Armarios", "Buena ubicación"],
  },
];
