

import logo from "./logo.svg";
import add_icon from "./add_icon.svg";
import product_list_icon from "./product_list_icon.svg";
import order_icon from "./order_icon.svg";
import upload_area from "./upload_area.png";
import profile_icon from "./profile_icon.png";
import menu_icon from "./menu_icon.svg";
import refresh_icon from "./refresh_icon.svg";

import organic_vegitable_image from "./organic_vegitable_image.png";
import fresh_fruits_image from "./fresh_fruits_image.png";
import bottles_image from "./bottles_image.png";
import maggi_image from "./maggi_image.png";
import dairy_product_image from "./dairy_product_image.png";
import bakery_image from "./bakery_image.png";
import grain_image from "./grain_image.png";

export const assets = {
  logo,
  add_icon,
  product_list_icon,
  order_icon,
  upload_area,
  profile_icon,
  menu_icon,
  refresh_icon,
};

// Dummy Products
export const dummyProducts = [
  {
    _id: "p1",
    name: "Apple",
    category: "Fruits",
    price: 120,
    offerPrice: 100,
    image: [],
    inStock: true,
  },
  {
    _id: "p2",
    name: "Milk",
    category: "Dairy",
    price: 60,
    offerPrice: 55,
    image: [],
    inStock: true,
  },
];

// Dummy Orders
export const dummyOrders = [
  {
    _id: "o1",
    customer: "RK",
    items: [
      {
        product: dummyProducts[0],
        quantity: 2,
      },
    ],
    amount: 200,
    status: "Order Placed",
    paymentType: "Online",
  },
];

export const categories = [
  {
    text: "Organic veggies",
    path: "Vegetables",
    image: organic_vegitable_image,
    bgColor: "#FEF6DA",
  },
  {
    text: "Fresh Fruits",
    path: "Fruits",
    image: fresh_fruits_image,
    bgColor: "#FEE0E0",
  },
  {
    text: "Cold Drinks",
    path: "Drinks",
    image: bottles_image,
    bgColor: "#F0F5DE",
  },
  {
    text: "Instant Food",
    path: "Instant",
    image: maggi_image,
    bgColor: "#E1F5EC",
  },
  {
    text: "Dairy Products",
    path: "Dairy",
    image: dairy_product_image,
    bgColor: "#FEE6CD",
  },
  {
    text: "Bakery & Breads",
    path: "Bakery",
    image: bakery_image,
    bgColor: "#E0F6FE",
  },
  {
    text: "Grains & Cereals",
    path: "Grains",
    image: grain_image,
    bgColor: "#F1E3F9",
  },
];