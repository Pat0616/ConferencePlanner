export interface Addon {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const addons: Addon[] = [
  {
    id: 1,
    name: "Projector",
    price: 200,
    image: "/public/projector.jpg",
  },
  {
    id: 2,
    name: "Speaker",
    price: 35,
    image: "/public/speaker.jpg",
  },
  {
    id: 3,
    name: "Microphone",
    price: 45,
    image: "/public/mic.jpg",
  },
   {
    id: 4,
    name: "Whiteboards",
    price: 80,
    image: "/public/whiteboard.jpg",
  },
   {
    id: 5,
    name: "Signage",
    price: 80,
    image: "/public/signage.jpg",
  },

];