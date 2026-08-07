import "./Gallery.css";
import { motion } from "framer-motion";

import gallery1 from "../../assets/gallery/gallery1.jpg";
import gallery2 from "../../assets/gallery/gallery2.jpg";
import gallery3 from "../../assets/gallery/gallery3.jpg";
import gallery4 from "../../assets/gallery/gallery4.jpg";
import gallery5 from "../../assets/gallery/gallery5.jpg";
import gallery6 from "../../assets/gallery/gallery6.jpg";
const galleryImages = [
  {
    image: gallery1,
    title: "Signature Desserts",
  },
  {
    image: gallery2,
    title: "Tiramisu Collection",
  },
  {
    image: gallery3,
    title: "Creamy Delight",
  },
  {
    image: gallery4,
    title: "Creamy Soft Serves",
  },
  {
    image: gallery5,
    title: "Spanish Churros",
  },
  {
    image: gallery6,
    title: "Dessert Moments",
  },
];

function Gallery(){

  return(

    <section id="gallery" className="gallery">


      <motion.p
        className="section-tag"
        initial={{
          opacity:0
        }}
        whileInView={{
          opacity:1
        }}
        viewport={{
  once:true
}}
      >
        OUR CREATIONS
      </motion.p>


<motion.h2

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
    duration:.7,
    ease:"easeOut"
  }}

>
  Dessert Gallery
</motion.h2>





      <div className="gallery-grid">


        {
          galleryImages.map((item,index)=>(


            <motion.div

              className="gallery-card"

              key={index}

              initial={{
                opacity:0,
                y:40
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              transition={{
  duration:.6,
  delay:index*0.12,
  ease:"easeOut"
}}

            >


              <img
                src={item.image}
                alt={item.title}
              />


              <div className="gallery-overlay">

                <h3>
                  {item.title}
                </h3>

              </div>


            </motion.div>


          ))
        }


      </div>


    </section>

  );

}


export default Gallery;