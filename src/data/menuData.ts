import { type ReactNode } from "react";

export type MenuCategory = 
  | "Pizza" 
  | "Burgers" 
  | "Shawarma, Wraps & Pratha" 
  | "Fries" 
  | "Wings & Chicken" 
  | "Family Deals" 
  | "Side Orders";

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  category: MenuCategory;
  price: string | number; // For varying prices or string like "500 / 1000 / 1350"
  prices?: { size: string; price: number }[]; // For pizzas
  image?: string;
  special?: boolean;
}

export const menuData: MenuItem[] = [
  // PIZZA
  {
    id: "p1",
    name: "Chicken Tikka",
    description: "Chicken Tikka, Naan, Black Olive, Cheese, Onion",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p2",
    name: "Chicken Fajita",
    description: "Fajita Chicken, Cheese, Bell Pepper",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p3",
    name: "Afghani Chicken",
    description: "Afghani Chicken, Lot of Cheese, Bell Pepper, Black Olive",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p4",
    name: "Super Supreme",
    description: "Chicken, Tikka, Fajita, Sausage, Bell Pepper, Cheese, Mushroom, Sweet Corn, Black Olive",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p5",
    name: "Chicken Kabab",
    description: "Chicken Kabab, Cheese, Onion, Bell Pepper, Mushrooms, Tomato",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1571066811602-716837d681de?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p6",
    name: "Jalapeno (Mexican)",
    description: "Spicy Chicken, Cheese, Green Onion, Bell Pepper, Jalapeno, Black Olive",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p7",
    name: "Cheese Lover",
    description: "Lot of Cheese, Tomato Sauce",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p8",
    name: "Vegetarian Pizza",
    description: "Mushrooms, Bell Pepper, Cheese, Onion, Sweet Corn, Black Olive",
    category: "Pizza",
    price: "500 - 1350",
    prices: [
      { size: "Small", price: 500 },
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p9",
    name: "Splitza",
    description: "2 in One (Any Two Flavours in One Pan)",
    category: "Pizza",
    price: "1000 - 1350",
    prices: [
      { size: "Regular", price: 1000 },
      { size: "Large", price: 1350 },
    ],
    image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p10",
    name: "Peri-Peri Pizza",
    description: "Peri-Peri Chicken, Bell Pepper, Cheese, Onion",
    category: "Pizza",
    special: true,
    price: "550 - 1450",
    prices: [
      { size: "Small", price: 550 },
      { size: "Regular", price: 1100 },
      { size: "Large", price: 1450 },
    ],
    image: "https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p11",
    name: "Mughlai Pizza",
    description: "Malai Tikka, Cheese, Bell Pepper, Mushroom, Onion, Black Olive",
    category: "Pizza",
    special: true,
    price: "550 - 1450",
    prices: [
      { size: "Small", price: 550 },
      { size: "Regular", price: 1100 },
      { size: "Large", price: 1450 },
    ],
    image: "https://images.unsplash.com/photo-1579684947550-22e945225d9a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p12",
    name: "Malai Boti",
    description: "Malai Boti, Cheese",
    category: "Pizza",
    special: true,
    price: "550 - 1450",
    prices: [
      { size: "Small", price: 550 },
      { size: "Regular", price: 1100 },
      { size: "Large", price: 1450 },
    ],
    image: "https://images.unsplash.com/photo-1627308595229-7830f5c92204?q=80&w=600&auto=format&fit=crop"
  },

  // BURGERS
  {
    id: "b1",
    name: "Zinger Burger",
    description: "1 Zinger Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "340 / Meal 550",
    prices: [
      { size: "Burger", price: 340 },
      { size: "Meal", price: 550 }
    ],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b2",
    name: "Fish Burger",
    description: "1 Fish Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "Meal Only",
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b3",
    name: "Chapli Burger",
    description: "1 Chapli Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "260 / Meal 470",
    prices: [
      { size: "Burger", price: 260 },
      { size: "Meal", price: 470 }
    ],
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b4",
    name: "Student Burger",
    description: "1 Student Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "210 / Meal 420",
    prices: [
      { size: "Burger", price: 210 },
      { size: "Meal", price: 420 }
    ],
    image: "https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b5",
    name: "Zinger Tower Burger",
    description: "1 Tower Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "470 / Meal 680",
    prices: [
      { size: "Burger", price: 470 },
      { size: "Meal", price: 680 }
    ],
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b6",
    name: "Chicken Burger",
    description: "1 Chicken Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "250 / Meal 460",
    prices: [
      { size: "Burger", price: 250 },
      { size: "Meal", price: 460 }
    ],
    image: "https://images.unsplash.com/photo-1615719413546-198b25453f85?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b7",
    name: "Double Chapli Burger",
    description: "1 Double Chapli. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "420 / Meal 630",
    prices: [
      { size: "Burger", price: 420 },
      { size: "Meal", price: 630 }
    ],
    image: "https://images.unsplash.com/photo-1594212691516-436f54db1c98?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b8",
    name: "Pizza Burger",
    description: "1 Pizza Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "390 / Meal 600",
    prices: [
      { size: "Burger", price: 390 },
      { size: "Meal", price: 600 }
    ],
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b9",
    name: "Tikka Tower Burger",
    description: "1 Tikka Tower. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "470 / Meal 680",
    prices: [
      { size: "Burger", price: 470 },
      { size: "Meal", price: 680 }
    ],
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b10",
    name: "Double Patty Burger",
    description: "1 Double Patty Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "420 / Meal 630",
    prices: [
      { size: "Burger", price: 420 },
      { size: "Meal", price: 630 }
    ],
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b11",
    name: "Zinger Mighty Burger",
    description: "1 Mighty Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "590 / Meal 800",
    prices: [
      { size: "Burger", price: 590 },
      { size: "Meal", price: 800 }
    ],
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b12",
    name: "Tikka Burger",
    description: "1 Tikka Burger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "250 / Meal 460",
    prices: [
      { size: "Burger", price: 250 },
      { size: "Meal", price: 460 }
    ],
    image: "https://images.unsplash.com/photo-1615719413546-198b25453f85?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b13",
    name: "Rocket Zinger Burger",
    description: "1 Rocket Zinger. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Burgers",
    price: "360 / Meal 570",
    prices: [
      { size: "Burger", price: 360 },
      { size: "Meal", price: 570 }
    ],
    image: "https://images.unsplash.com/photo-1594212691516-436f54db1c98?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b14",
    name: "Jumbo Burger",
    description: "1 Jumbo Burger. Meal includes 1 Reg. Fries",
    category: "Burgers",
    price: "280 / Meal 490",
    prices: [
      { size: "Burger", price: 280 },
      { size: "Meal", price: 490 }
    ],
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "b15",
    name: "Beef Angus Burger",
    description: "1 Beef Patty 150gm, Onion Ring, Cheese Slice, Caramelize Onion, Chipotle Sauce. Meal includes 1 Reg. Fries, 1 Drink 350ml. Extra Patty 150g Rs. 300/-",
    category: "Burgers",
    price: "530 / Meal 740",
    prices: [
      { size: "Burger", price: 530 },
      { size: "Meal", price: 740 }
    ],
    special: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop"
  },

  // SHAWARMA, WRAPS & PRATHA
  {
    id: "w1",
    name: "Tortilla Wrap",
    description: "Chicken Fillet, Fries, Chipotle Sauce, Atomic Sauce, Salad",
    category: "Shawarma, Wraps & Pratha",
    price: "530 / Meal 740",
    prices: [
      { size: "Solo", price: 530 },
      { size: "Meal", price: 740 }
    ],
    image: "https://images.unsplash.com/photo-1626804475297-41609ea004eb?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w2",
    name: "Zinger Tortilla Wrap",
    description: "Zinger Fillet, Fries, Chipotle Sauce, Atomic Sauce, Salad, Jalapeno",
    category: "Shawarma, Wraps & Pratha",
    price: "470 / Meal 680",
    prices: [
      { size: "Solo", price: 470 },
      { size: "Meal", price: 680 }
    ],
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w3",
    name: "Tikka Shawarma",
    description: "1 Shawarma. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Shawarma, Wraps & Pratha",
    price: "230 / Meal 440",
    prices: [
      { size: "Solo", price: 230 },
      { size: "Meal", price: 440 }
    ],
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w4",
    name: "Pratha Wrap",
    description: "1 Pratha Wrap. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Shawarma, Wraps & Pratha",
    price: "240 / Meal 450",
    prices: [
      { size: "Solo", price: 240 },
      { size: "Meal", price: 450 }
    ],
    image: "https://images.unsplash.com/photo-1649931818274-1229712df61d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w5",
    name: "Turkish Pratha",
    description: "1 Turkish Pratha. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Shawarma, Wraps & Pratha",
    price: "390 / Meal 600",
    prices: [
      { size: "Solo", price: 390 },
      { size: "Meal", price: 600 }
    ],
    image: "https://images.unsplash.com/photo-1626804475297-41609ea004eb?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w6",
    name: "Kabab Pratha",
    description: "1 Kabab Pratha. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Shawarma, Wraps & Pratha",
    price: "240 / Meal 450",
    prices: [
      { size: "Solo", price: 240 },
      { size: "Meal", price: 450 }
    ],
    image: "https://images.unsplash.com/photo-1649931818274-1229712df61d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w7",
    name: "Pizza Pratha",
    description: "Pizza Pratha",
    category: "Shawarma, Wraps & Pratha",
    price: 550,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w8",
    name: "Zinger Twister",
    description: "1 Twister. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Shawarma, Wraps & Pratha",
    price: "340 / Meal 550",
    prices: [
      { size: "Solo", price: 340 },
      { size: "Meal", price: 550 }
    ],
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "w9",
    name: "Pratha Twister",
    description: "1 Pratha Twister. Meal includes 1 Reg. Fries, 1 Drink 350ml",
    category: "Shawarma, Wraps & Pratha",
    price: "360 / Meal 570",
    prices: [
      { size: "Solo", price: 360 },
      { size: "Meal", price: 570 }
    ],
    image: "https://images.unsplash.com/photo-1649931818274-1229712df61d?q=80&w=600&auto=format&fit=crop"
  },

  // FRIES
  {
    id: "f1",
    name: "French Fries",
    category: "Fries",
    price: "150 / 200",
    prices: [
      { size: "Regular", price: 150 },
      { size: "Large", price: 200 }
    ],
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "f2",
    name: "Loaded Fries",
    category: "Fries",
    price: "380 / 580",
    prices: [
      { size: "Regular", price: 380 },
      { size: "Large", price: 580 }
    ],
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=600&auto=format&fit=crop"
  },

  // WINGS & CHICKEN
  {
    id: "c1",
    name: "Grilled Wing",
    description: "6 Pcs.",
    category: "Wings & Chicken",
    price: 280,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "c2",
    name: "Hot Wings",
    description: "2-Wings 220, 4-Wings 400",
    category: "Wings & Chicken",
    price: "220 / 400",
    prices: [
      { size: "2-Wings", price: 220 },
      { size: "4-Wings", price: 400 }
    ],
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "c3",
    name: "Nuggets",
    description: "5-Nug 220, 10-Nug 400",
    category: "Wings & Chicken",
    price: "220 / 400",
    prices: [
      { size: "5 Pcs", price: 220 },
      { size: "10 Pcs", price: 400 }
    ],
    image: "https://images.unsplash.com/photo-1562967914-01efa7e87832?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "c4",
    name: "Hot Shot",
    description: "12 Pcs.",
    category: "Wings & Chicken",
    price: 400,
    image: "https://images.unsplash.com/photo-1600688640268-6c8fbf656f45?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "c5",
    name: "Crispy Deal",
    description: "Chicken 400, Meal 610 — 2-Pcs. Chicken, 1 Reg. Fries, 1 Drink 350ml",
    category: "Wings & Chicken",
    price: "400 / 610",
    prices: [
      { size: "Chicken", price: 400 },
      { size: "Meal", price: 610 }
    ],
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop"
  },

  // FAMILY DEALS
  {
    id: "fd1",
    name: "Family Meal-1",
    description: "4-Zinger Burger, 4-Pcs. Chickens, 1-Drink 1.5 Ltr., 3-Reg. Fries",
    category: "Family Deals",
    price: 2700,
    image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "fd2",
    name: "Family Meal-2",
    description: "10-Pcs. Chickens, 3-Reg. Fries, 4-Burger Buns, 1-Drink 1.5 Ltr.",
    category: "Family Deals",
    price: 2700,
    image: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "fd3",
    name: "Zinger Deal-1",
    description: "1-Zinger Burger, 1-Drum Stick, 1-Drink 350ml",
    category: "Family Deals",
    price: 600,
    image: "https://images.unsplash.com/photo-1615719413546-198b25453f85?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "fd4",
    name: "Zinger Deal-2",
    description: "2-Zinger Burger, 1-Reg. Fries, 1-Drink 500ml",
    category: "Family Deals",
    price: 920,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop"
  },

  // SIDE ORDERS
  { id: "s1", name: "Crispy & Spicy Burger", category: "Side Orders", price: 420, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
  { id: "s2", name: "Double Tikka Burger", category: "Side Orders", price: 420, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop" },
  { id: "s3", name: "Pizza Burger with Zinger", category: "Side Orders", price: 500, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop" },
  { id: "s4", name: "Chicken Pc", category: "Side Orders", price: 210, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop" },
  { id: "s5", name: "Fish Filled", category: "Side Orders", price: 210, image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=600&auto=format&fit=crop" },
  { id: "s6", name: "Cheese Slice", category: "Side Orders", price: 50, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=600&auto=format&fit=crop" },
  { id: "s7", name: "Garlic Mayo Dip Sauce", category: "Side Orders", price: 70, image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?q=80&w=600&auto=format&fit=crop" },
];
