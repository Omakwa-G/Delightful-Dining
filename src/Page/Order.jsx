import React, { useState } from "react";
import s2 from "../assets/sweets (2).jpg";
import s3 from "../assets/desserts (5).jpg";
import s4 from "../assets/s4.jpg";
import s5 from "../assets/desserts (8).jpg";
import s6 from "../assets/desserts (2).jpg";
import s7 from "../assets/desserts (4).jpg";
import s8 from "../assets/desserts (9).jpg";
import s9 from "../assets/doughnut.jpg";
import s10 from "../assets/spag.jpg";
import s11 from "../assets/sweets(breakfast).jpg";
import s12 from "../assets/old.jpg";
import s13 from "../assets/steak.jpg";
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";
import p5 from "../assets/p5.jpg";
import p7 from "../assets/p7.jpg";
import p8 from "../assets/p8.jpg";
import p9 from "../assets/p9.jpg";
import p10 from "../assets/p10.jpg";
import b1 from "../assets/beautiful sweet(breakfast order).jpg";
import d1 from "../assets/cake.jpg";
import d3 from "../assets/sweets.jpg";
import d4 from "../assets/sweets (4).jpg";
import d5 from "../assets/mac.jpg";
import SearchButton from "../Components/SearchButton";


const menuItems = [

  {
    id: 1,
    name: "JIMIN SWEETS",
    image: s2,
    price: 25,
    description: "Sweet and smooth texture, cool and dissolving on your tongue",
    category: "Main",
  },
  {
    id: 2,
    name: "Wafer Creme",
    image: s3,
    price: 12,
    description: "Crispy and soft at the same time",
    category: "Starter",
  },
  {
    id: 3,
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    price: 9,
    description: "Decadent and rich, served with a scoop of vanilla ice cream.",
    category: "Dessert",
  },
    {
    id: 4,
    name: "Fruit Sweet Palate",
    image: s4,
    price: 12,
    description: "Fruits and sweets, deliciously mindblowing",
    category: "Starter",
  },
    {
    id: 5,
    name: "SUGA dessert",
    image: s5,
    price: 12,
    description: "Topnotch textue, does not glue to teeth",
    category: "Dessert",
  },
    {
    id: 6,
    name: "Italian Delight",
    image: s6,
    price: 12,
    description: "Delicious Italian delicacy with a rich taste with berries",
    category: "Starter",
  },
    {
    id: 7,
    name: "Chocolate Icing Cookies",
    image: s7,
    price: 12,
    description: "An innovation into truly interesting and refreshing sweets",
    category: "Starter",
  },
    {
    id: 8,
    name: "Luxurious Bonessa",
    image: s8,
    price: 12,
    description: "Interesting recipe with a prolonged and enriched aftertaste",
    category: "Starter",
  },
    {
    id: 9,
    name: "Back In Italy Spaghetti",
    image: s10,
    price: 12,
    description: "Sweet spaghetti carbonara with exquisite taste and texture",
    category: "Main meal",
  },
    {
    id: 10,
    name: "Doughnut",
    image: s9,
    price: 12,
    description: "Milky doughnut with balanced sweetness with icing on top.",
    category: "Dessert",
  },
      {
    id: 11,
    name: "Foamy tea and strawberry flavoured cake",
    image: s11,
    price: 12,
    description: "A mix of sweetness and tea",
    category: "breakfast menu",
  },
      {
    id: 12,
    name: "Chicken Egg Vegetable Rice",
    image: s12,
    price: 12,
    description: "A burst of protein with an enriched taste",
    category: "Starter",
  },
        {
    id: 13,
    name: "Steak Delicious",
    image: s13,
    price: 12,
    description: "A satisfying steak with a burst of extraordinary",
    category: "Main meal",
  },
   {
    id: 14,
    name: "RM pancakes",
    image: p1,
    price: 12,
    description: "As yummy as the mam himself, RM in BTS",
    category: "Starter",
  },
   {
    id: 15,
    name: "Brazil delight with a pinch of cheese",
    image: p2,
    price: 12,
    description: "Moderately sweet, perfect for everyone",
    category: "Starter",
  },
   {
    id: 16,
    name: "Tri flavour ice cream",
    image: p3,
    price: 12,
    description: "Ice cream in a different wrappimg",
    category: "Starter",
  },
   {
    id: 17,
    name: "Vegetarian spaghetti with mildly grilled onions",
    image: p4,
    price: 12,
    description: "Smooth blend of flavours",
    category: "Starter",
  },
   {
    id: 18,
    name: "Grilled Osteichythes",
    image: p5,
    price: 12,
    description: "Burst of nutrients, very healthy China inspired dish",
    category: "Main meal",
  },
   
   {
    id: 20,
    name: "Doughnut with chicikate toppings",
    image: p7,
    price: 12,
    description: "Yum",
    category: "Starter",
  },
   {
    id: 21,
    name: "Grilled pork",
    image: p8,
    price: 12,
    description: "A flavourful China inspired dish",
    category: "Starter",
  },
   {
    id: 22,
    name: "Samosas",
    image: p9,
    price: 12,
    description: "Crispy and yum with a thin dough",
    category: "Starter",
  },
   {
    id: 23,
    name: "Layered chocolate flavoured punch cake with sugar toppings",
    image: p10,
    price: 12,
    description: "Decadent with a rich feel of melting in the mouth",
    category: "Starter",
  },
   {
    id: 24,
    name: "Breakfast Love Cakes",
    image: b1,
    price: 12,
    description: "A breakfast full platter filled with interesting tastes and wanting more",
    category: "Starter",
  },
 
    {
    id: 26,
    name: "Chocolate pastry",
    image: d1,
    price: 12,
    description: "Delightful",
    category: "Starter",
  },

    {
    id: 26,
    name: "Marinette sweets",
    image: d3,
    price: 12,
    description: "Decadent",
    category: "Starter",
  },
    {
    id: 27,
    name: "Macaroni with grated cheese",
    image: d5,
    price: 12,
    description: "Jollof mac and cheese(optional)",
    category: "Starter",
  },
      {
    id: 28,
    name: "Choco sweets",
    image: d4,
    price: 12,
    description: "Chocolate Flacoured Sweets",
    category: "Dessert",
  },
];
   


const OrderPage = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const exists = cart.find((x) => x.id === item.id);
    if (exists) {
      setCart(
        cart.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="bg-white min-h-screen p-10 pt-[120px] font-sans">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
        Place Your Order
      </h1>
      <SearchButton/>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Menu */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-6 text-gray-700">Menu</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl shadow-sm p-5 hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-60 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                <p className="text-gray-600 text-sm mt-2">{item.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold text-lg text-gray-700">${item.price}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-yellow-500 text-white px-4 py-1.5 rounded hover:bg-yellow-600"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div className="w-full lg:w-1/3 border rounded-xl p-6 shadow-md bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Order</h2>
          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <>
              <ul className="space-y-4">
                {cart.map((item) => (
                  <li key={item.id} className="flex justify-between items-center">
                    <span>
                      {item.name} × {item.qty}
                    </span>
                    <span className="text-gray-700 font-semibold">
                      ${item.price * item.qty}
                    </span>
                  </li>
                ))}
              </ul>
              <hr className="my-4" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>${total}</span>
              </div>
              <button className="mt-6 w-full bg-black text-white py-2 rounded hover:bg-gray-800">
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
