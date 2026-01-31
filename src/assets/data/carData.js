// import all images from assets/images directory
import img01 from "../all-images/cars-img/nissan-offer.png";
import img02 from "../all-images/cars-img/offer-toyota.png";
import img03 from "../all-images/cars-img/bmw-offer.png";
import img04 from "../all-images/cars-img/nissan-offer.png";
import img05 from "../all-images/cars-img/offer-toyota.png";
import img06 from "../all-images/cars-img/mercedes-offer.png";
import img07 from "../all-images/cars-img/toyota-offer-2.png";
import img08 from "../all-images/cars-img/mercedes-offer.png";

const carData = [
  {
    id: 1,
    brand: "Tesla",
    rating: 112,
    carName: "Tesla Model S",
    imgUrl: img01,
    model: "2023",
    price: 150,
    speed: "350 km/h",
    gps: "Advanced GPS Navigation",
    seatType: "Premium Heated Seats",
    automatic: "Automatic",
    description:
      "Experience the future of driving with the Tesla Model S. Electric power, luxurious interiors, and cutting-edge tech make every ride smooth and exhilarating.",
  },

  {
    id: 2,
    brand: "Toyota",
    rating: 102,
    carName: "Toyota Camry",
    imgUrl: img02,
    model: "2022",
    price: 80,
    speed: "180 km/h",
    gps: "GPS Navigation",
    seatType: "Comfort Seats",
    automatic: "Automatic",
    description:
      "The Toyota Camry combines reliability with comfort. Ideal for city drives or long trips, it offers smooth handling, modern features, and excellent fuel efficiency.",
  },

  {
    id: 3,
    brand: "BMW",
    rating: 132,
    carName: "BMW X5",
    imgUrl: img03,
    model: "2023",
    price: 200,
    speed: "250 km/h",
    gps: "Smart GPS Navigation",
    seatType: "Luxury Leather Seats",
    automatic: "Automatic",
    description:
      "The BMW X5 is a perfect blend of performance and elegance. With powerful engines and premium interiors, it ensures a luxurious driving experience.",
  },

  {
    id: 4,
    brand: "Nissan",
    rating: 102,
    carName: "Nissan Altima",
    imgUrl: img04,
    model: "2022",
    price: 70,
    speed: "200 km/h",
    gps: "GPS Navigation",
    seatType: "Heated Seats",
    automatic: "Automatic",
    description:
      "Nissan Altima offers a smooth ride with modern tech features and a comfortable cabin, making it perfect for both city and highway journeys.",
  },

  {
    id: 5,
    brand: "Ferrari",
    rating: 94,
    carName: "Ferrari Roma",
    imgUrl: img05,
    model: "2023",
    price: 500,
    speed: "320 km/h",
    gps: "Advanced GPS",
    seatType: "Sport Seats",
    automatic: "Automatic",
    description:
      "Ferrari Roma is pure Italian luxury and performance. Sleek design, powerful V8 engine, and top-tier handling create an unmatched driving thrill.",
  },

  {
    id: 6,
    brand: "Mercedes",
    rating: 119,
    carName: "Mercedes-Benz GLE",
    imgUrl: img06,
    model: "2023",
    price: 220,
    speed: "240 km/h",
    gps: "Smart Navigation System",
    seatType: "Luxury Heated Seats",
    automatic: "Automatic",
    description:
      "The Mercedes-Benz GLE delivers a refined experience with luxury interiors, smooth handling, and advanced safety features for an exceptional drive.",
  },

  {
    id: 7,
    brand: "Audi",
    rating: 82,
    carName: "Audi Q7",
    imgUrl: img07,
    model: "2022",
    price: 180,
    speed: "230 km/h",
    gps: "GPS Navigation",
    seatType: "Premium Leather Seats",
    automatic: "Automatic",
    description:
      "Audi Q7 offers a blend of style, performance, and comfort. Its spacious cabin and intelligent features make it ideal for family trips or business travel.",
  },

  {
    id: 8,
    brand: "Rolls Royce",
    rating: 52,
    carName: "Rolls Royce Ghost",
    imgUrl: img08,
    model: "2023",
    price: 1000,
    speed: "250 km/h",
    gps: "Luxury GPS Navigation",
    seatType: "Full Leather Luxury Seats",
    automatic: "Automatic",
    description:
      "The Rolls Royce Ghost is the pinnacle of automotive luxury. Handcrafted interiors, smooth ride, and unmatched elegance make it a dream car for any enthusiast.",
  },
];

export default carData;
