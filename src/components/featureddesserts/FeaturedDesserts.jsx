import "./FeaturedDesserts.css";
import { motion } from "framer-motion";
import { useState } from "react";

import cookiesImg from "../../assets/cookies.png";
import tiramisuImg from "../../assets/tiramisu.png";
import milkshakeImg from "../../assets/milkshake.png";
import softserveImg from "../../assets/softserve.png";
import churrosImg from "../../assets/churros.png";

const desserts = [
  {
    title: "Chunky Cookies",
    subtitle: "Warm • Gooey • Freshly Baked",
    image: cookiesImg,
    items: [
      { name: "OG Choco Chunk", price: "₹150" },
      { name: "Biscoff'd", price: "₹150" },
      { name: "Nutty Pistachio", price: "₹150" },
      { name: "Peanut Butter", price: "₹150" },
       { name: "Triple Chocolate", price: "₹150" },
        { name: "Nutella Lava", price: "₹150" },
         { name: "Oreo Dream", price: "₹150" },
         { name: " Red velvet", price: "₹150" },
    ],
  },

  {
    title: "Tiramisu Tub",
    subtitle: "Creamy Italian Delight",
    image: tiramisuImg,
    items: [
      { name: "Classic Tiramisu Tub", price: "₹350" },
      { name: "Espresso Tiramisu Tub", price: "₹350" },
      { name: "Very Berry Tiramisu Tub", price: "₹400" },
      { name: "Nutella Tiramisu Tub", price: "₹450" },
      { name: "Biscoff caramel Tiramisu Tub", price: "₹450" },
      { name: "Pistachio Tiramisu Tub", price: "₹450" },
    ],
  },

  {
    title: "Milkshakes",
    subtitle: "Rich • Thick • Creamy",
    image: milkshakeImg,
    items: [
        { name: "Vanilla Bean Milkshake", price: "₹150" },
        { name: "Classic Chocolate Milkshake", price: "₹150" },
        { name: "PB Smooth Milkshake", price: "₹175" },
        { name: "Strawberry Milkshake", price: "₹175" },
      { name: "Coffee Milkshake", price: "₹175" },
       { name: "Oreo Milkshake", price: "₹175" },
       { name: "Biscoff Milkshake", price: "₹200" },
      { name: "Nutella Brownie Shake", price: "₹200" },
       { name: "Pistachio Milkshake", price: "₹200" },
     
    ],
  },

  {
    title: "Softserve Sundae",
    subtitle: "Smooth & Silky",
    image: softserveImg,
    items: [
      { name: "Vanilla", price: "₹75" },
      { name: "Chocolate", price: "₹75" },
      { name: "Choco Vanilla", price: "₹75" },
      { name: "Nutella", price: "₹150" },
       { name: "Cookie Monster", price: "₹150" },
        { name: "Biscoff Crush", price: "₹150" },
         { name: "Straw-Bae", price: "₹150" },
          { name: "PB&J", price: "₹150" },
    ],
  },

  {
    title: "Spanish Churros",
    subtitle: "Golden • Crispy • Chocolate Dip",
    image: churrosImg,
    items: [
      { name: "Stick Churros with Dip", price: "₹125" },
      { name: "Mix and Match Sundae", price: "₹175" },
      { name: "Stick Churros with Dipx2", price: "₹220" },
      { name: "Dark chocolate Dip"}, 
        {name: "Nutella Dip" },
      { name: "White chocolate Dip"},
      { name: "Pistachio Dip" },
      { name: "Milk chocolate Dip"}, 
      {name: "Biscoff Dip" },
    ],
  },
];


function FeaturedDesserts() {

  const [selectedDessert, setSelectedDessert] = useState(null);


  return (
<section id="menu" className="featured">

  <motion.p
    className="section-tag"
    initial={{ opacity:0, y:30 }}
    whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true }}
    transition={{ duration:.5 }}
  >
    PREMIUM COLLECTION
  </motion.p>


  <motion.h2
    initial={{ opacity:0, y:40 }}
    whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true }}
    transition={{ duration:.6 }}
  >
    Signature Collection
  </motion.h2>


  <div className="dessert-grid">

    {desserts.map((item,index)=>(

      <motion.div
        key={index}
        className="dessert-card"

        initial={{
          opacity:0,
          y:40
        }}

        whileInView={{
          opacity:1,
          y:0
        }}

        viewport={{
          once:true
        }}

        transition={{
          duration:.5,
          delay:index*.08
        }}

        whileHover={{
          y:-12,
          scale:1.02
        }}
      >

        <div className="image-box">

          <div className="image-glow"></div>

          <img
            src={item.image}
            alt={item.title}
            draggable="false"
          />

        </div>


        <h3>
          {item.title}
        </h3>


        <p>
          {item.subtitle}
        </p>


        <span onClick={()=>setSelectedDessert(item)}>
          View Menu →
        </span>


      </motion.div>

    ))}

  </div>


  {selectedDessert && (

    <div className="menu-overlay">

      <motion.div
        className="menu-popup"

        initial={{
          opacity:0,
          scale:.9
        }}

        animate={{
          opacity:1,
          scale:1
        }}

        transition={{
          duration:.3
        }}
      >

        <button
          className="close-menu"
          onClick={()=>setSelectedDessert(null)}
        >
          ✕
        </button>


        <h2>
          {selectedDessert.title}
        </h2>


        <p className="menu-popup-subtitle">
          {selectedDessert.subtitle}
        </p>


        <div className="menu-items">

        {
          selectedDessert.items.map((item,index)=>(

            <div 
              className="menu-item"
              key={index}
            >

              <span>
                {item.name}
              </span>

              <span>
                {item.price}
              </span>

            </div>

          ))
        }

        </div>


      </motion.div>

    </div>

  )}


</section>
);

}

export default FeaturedDesserts;