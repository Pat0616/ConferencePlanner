export interface Room {
  id: number;
  name: string;
  capasity?: number;
  price: number;
  image: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Conference Room",
    capasity: 15,
    price: 1500,
    image: "/public/room1.jpeg",
  },
  {
    id: 2,
    name: "Auditorium Hall",
    capasity: 200,
    price: 5500,
    image: "/public/room2.jpg",
  },
  {
    id: 3,
    name: "Presentation Room",
    capasity: 50,
    price: 3500,
    image: "/public/room3.jpg",
  },
  {
    id: 4,
    name: "Large Meeting Room",
    capasity: 10,
    price: 1000,
    image: "/public/room4.jpg",
  },
  {
    id: 5,
    name: "Small Meeting Room",
    capasity: 5,
    price: 800,
    image: "/public/room5.jpg",
  },
];