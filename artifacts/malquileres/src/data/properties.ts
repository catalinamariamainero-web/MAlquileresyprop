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

export const anualProps: Property[] = [
  {
    images: [
      "/images/casa-norte-exterior.jpg",
      "/images/casa-norte-portada.jpg",
      "/images/casa-norte-lateral.jpg",
      "/images/casa-norte-patio.jpg",
      "/images/casa-norte-pasillo1.jpg",
      "/images/casa-norte-pasillo2.jpg",
      "/images/casa-norte-living-hogar.jpg",
      "/images/casa-norte-living2.jpg",
      "/images/casa-norte-salon.jpg",
      "/images/casa-norte-dorm1.jpg",
      "/images/casa-norte-dorm2.jpg",
      "/images/casa-norte-dorm3.jpg",
      "/images/casa-norte-dorm4.jpg",
      "/images/casa-norte-dorm5.jpg",
      "/images/casa-norte-dorm6.jpg",
      "/images/casa-norte-cocina.jpg",
      "/images/casa-norte-bano1.jpg",
      "/images/casa-norte-bano2.jpg",
    ],
    name: "Casa en Córdoba",
    location: "Zona Norte, Córdoba, Argentina",
    price: "$1.300.000",
    priceSuffix: "ARS / mes",
    beds: 3,
    baths: 2,
    amenities: ["Zona norte", "Asador", "Patio", "Cochera cerrada", "Buen barrio", "Armarios", "Hogar"],
    description: "Casa amplia con 3 dormitorios, 2 baños y 2 ambientes comunes.",
  },
];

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
