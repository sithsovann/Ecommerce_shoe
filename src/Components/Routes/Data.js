const menu = [
  {
    "id": 1,
    "title": "Home",
    "link": "/"
  },
  {
    "id": 2,
    "title": "Category",
    "link": "/category"
  },
  {
    "id": 3,
    "title": "About",
    "link": "/kids"
  },
  {
    "id": 4,
    "title": "Contact",
    "link": "/sports"
  },
 
];
export default menu

export const ShoeCategory = [
  
  {
    "id": 1,
    "name": "Product1",
    "description": "Sneaker with big Air heel.",
    "image": "https://i.pinimg.com/736x/db/37/58/db3758547ec2f2c822f82d8277a5564d.jpg",
    linkURL:"/Product1"
  },
  {
    "id": 2,
    "name": "Product2",
    "description": "Boost cushioning running shoe.",
    "image": "https://i.pinimg.com/736x/ca/e0/44/cae044e42e074086cf562c738d1eb51c.jpg",
    linkURL:"/Product2"
  },
  {
    "id": 3,
    "name": "Product3",
    "description": "Chunky retro-style sneaker.",
    "image": "https://i.pinimg.com/736x/4a/dd/7a/4add7a72241bc48ff3a0c0797df5d723.jpg",
    linkURL:"/Product3"
  },
  {
    "id": 4,
    "name": "Product4",
    "description": "Classic everyday sneaker.",
    "image": "https://i.pinimg.com/736x/55/7e/8f/557e8fb2be55a09a3f6ed35709cada68.jpg",
    linkURL:"/Product4"
  },
  {
    "id": 5,
    "name": "Product5",
    "description": "Timeless canvas classic.",
    "image": "https://i.pinimg.com/736x/29/7b/25/297b25d0c0242ccc78af7782ab23d879.jpg",
    linkURL:"/Product5"
  }
]

export const Product1Item = [
  {
     id: 1,
    name: "Classic Beach Flip-Flops",
    description: "Lightweight flip-flops perfect for the beach with anti-slip rubber sole.",
    price: 9.99,
    qty: 50,
    image: "https://i.pinimg.com/736x/c1/47/d7/c147d75d161d89ee196b1e3622fecb8c.jpg",
    category: "Flip-Flops"
  },
  {
    id: 2,
    name: "Comfort Foam Flip-Flops",
    description: "Soft foam cushioning with durable straps for everyday comfort.",
    price: 12.49,
    qty: 35,
    image: "https://i.pinimg.com/736x/de/00/9b/de009ba932968ceeeadf9b1e06561ca3.jpg",
    category: "Flip-Flops"
  },
  {
    id: 3,
    name: "Sporty Flip-Flops",
    description: "Sporty design with arch support, suitable for casual walks.",
    price: 15.99,
    qty: 40,
    image: "https://i.pinimg.com/1200x/43/b0/dc/43b0dce1190c75c3eb2a1ef6f270aff8.jpg",
    category: "Flip-Flops"
  },
  {
    id: 4,
    name: "Leather Flip-Flops",
    description: "Stylish leather straps with cushioned sole for premium look.",
    price: 22.99,
    qty: 20,
    image: "https://i.pinimg.com/1200x/23/54/14/235414d8f78fe747096b596ee6f81a8f.jpg",
    category: "Flip-Flops"
  },
  {
    id: 5,
    name: "Kids Colorful Flip-Flops",
    description: "Bright and fun designs for kids with durable rubber sole.",
    price: 7.99,
    qty: 60,
    image: "https://i.pinimg.com/1200x/34/74/19/3474198c1890354a17ea082951dba274.jpg",
    category: "Flip-Flops"
  },
  {
    id: 6,
    name: "Waterproof Flip-Flops",
    description: "laldkjf sdfj dlsjlfa alkdjf laskjdf asldfj alskdjf ",
    price: 11.50,
    qty: 45,
    image: "https://i.pinimg.com/1200x/f4/13/0a/f4130a153e057ec9a2de0eea0ee31ae4.jpg",
    category: "Flip-Flops"
  },
  {
    id: 7,
    name: "Fashion Flip-Flops",
    description: "sdlfjl slkdjf alksdjf salkdfj sda fjsdafl j",
    price: 13.75,
    qty: 30,
    image: "https://i.pinimg.com/736x/cc/d8/fb/ccd8fb129b7487072510456cfe9522c3.jpg",
    category: "Flip-Flops"
  },
  {
    id: 8,
    name: "Eco-Friendly Flip-Flops",
    description: "Made from recycled materials with comfortable sole.",
    price: 16.99,
    qty: 25,
    image: "https://i.pinimg.com/1200x/b3/26/33/b32633ad8424fab2bec5d742c1c6a70b.jpg",
    category: "Flip-Flops"
  }
]

export const AllArray = [
  ...Product1Item
]

console.log(AllArray);


