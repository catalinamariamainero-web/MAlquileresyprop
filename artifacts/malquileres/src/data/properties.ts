export interface Property {
  image: string;
  name: string;
  location: string;
  price: string;
  priceSuffix: string;
  beds: number;
  baths: number;
  sqft?: number;
}

export const temporalProps: Property[] = [
  {
    image: "/images/temporal-1.png",
    name: "Departamento Moderno Soho",
    location: "Palermo Soho, CABA",
    price: "$85",
    priceSuffix: "USD / noche",
    beds: 1,
    baths: 1,
  },
  {
    image: "/images/temporal-2.png",
    name: "Balcón con Vista Río",
    location: "Puerto Madero, CABA",
    price: "$120",
    priceSuffix: "USD / noche",
    beds: 2,
    baths: 2,
  },
  {
    image: "/images/temporal-3.png",
    name: "Estudio Minimalista",
    location: "Recoleta, CABA",
    price: "$65",
    priceSuffix: "USD / noche",
    beds: 1,
    baths: 1,
  },
];

export const anualProps: Property[] = [
  {
    image: "/images/anual-1.png",
    name: "Casa Familiar Jardín",
    location: "San Isidro, GBA",
    price: "$1,200",
    priceSuffix: "USD / mes",
    beds: 4,
    baths: 3,
    sqft: 250,
  },
  {
    image: "/images/anual-2.png",
    name: "Casa Moderna Barrio Cerrado",
    location: "Nordelta, GBA",
    price: "$2,500",
    priceSuffix: "USD / mes",
    beds: 5,
    baths: 4,
    sqft: 400,
  },
  {
    image: "/images/anual-3.png",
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
    image: "/images/venta-1.png",
    name: "Villa de Lujo con Piscina",
    location: "Pilar, GBA",
    price: "$450,000",
    priceSuffix: "USD",
    beds: 4,
    baths: 4,
    sqft: 350,
  },
  {
    image: "/images/venta-2.png",
    name: "Penthouse Dúplex",
    location: "Belgrano R, CABA",
    price: "$850,000",
    priceSuffix: "USD",
    beds: 3,
    baths: 3,
    sqft: 280,
  },
  {
    image: "/images/venta-3.png",
    name: "Casa Estilo Racionalista",
    location: "Vicente López, CABA",
    price: "$320,000",
    priceSuffix: "USD",
    beds: 3,
    baths: 2,
    sqft: 200,
  },
];
