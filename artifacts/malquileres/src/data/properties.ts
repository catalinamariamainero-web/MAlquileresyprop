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
  },
];

export const anualProps: Property[] = [
  {
    images: ["/images/anual-1.png"],
    name: "Casa Familiar Jardín",
    location: "San Isidro, GBA",
    price: "$1,200",
    priceSuffix: "USD / mes",
    beds: 4,
    baths: 3,
    sqft: 250,
  },
  {
    images: ["/images/anual-2.png"],
    name: "Casa Moderna Barrio Cerrado",
    location: "Nordelta, GBA",
    price: "$2,500",
    priceSuffix: "USD / mes",
    beds: 5,
    baths: 4,
    sqft: 400,
  },
  {
    images: ["/images/anual-3.png"],
    name: "Piso Exclusivo Recoleta",
    location: "Recoleta, CABA",
    price: "$1,800",
    priceSuffix: "USD / mes",
    beds: 3,
    baths: 2,
    sqft: 180,
  },
];

export const ventaProps: Property[] = [
  {
    images: ["/images/venta-1.png"],
    name: "Villa de Lujo con Piscina",
    location: "Pilar, GBA",
    price: "$450,000",
    priceSuffix: "USD",
    beds: 4,
    baths: 4,
    sqft: 350,
  },
  {
    images: ["/images/venta-2.png"],
    name: "Penthouse Dúplex",
    location: "Belgrano R, CABA",
    price: "$850,000",
    priceSuffix: "USD",
    beds: 3,
    baths: 3,
    sqft: 280,
  },
  {
    images: ["/images/venta-3.png"],
    name: "Casa Estilo Racionalista",
    location: "Vicente López, CABA",
    price: "$320,000",
    priceSuffix: "USD",
    beds: 3,
    baths: 2,
    sqft: 200,
  },
];
