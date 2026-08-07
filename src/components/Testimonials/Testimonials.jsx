import "./Testimonials.css";
import { motion } from "framer-motion";


const reviews = [
  {
    name: "Dessert Lover, Ahmedabad",
    review:
      "The Classic Eggless Tiramisu Tub was genuinely premium. Smooth texture, perfect flavour balance, and felt like a café-style dessert at a reasonable price.",
    rating: "★★★★★",
  },

  {
    name: "Chubby's Customer",
    review:
      "Tried the tiramisu, churros, cookies, milkshakes and soft serves. Everything was incredible, especially the creamy milkshakes and soft serves.",
    rating: "★★★★★",
  },

  {
    name: "Dessert Enthusiast",
    review:
      "The cookies were delicious and the churros were really good. A great place for dessert lovers looking for something special.",
    rating: "★★★★☆",
  },
];

function Testimonials(){

  return(

    <section id="reviews" className="testimonials">


      <motion.p
  className="section-tag"
  initial={{opacity:0}}
  whileInView={{opacity:1}}
>
        CUSTOMER LOVE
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
    duration:.7
  }}
>
        What People Say
      </motion.h2>




      <div className="review-grid">


        {
          reviews.map((item,index)=>(

            <motion.div
              className="review-card"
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
  delay:index*.15
}}

            >


              <div className="stars">
                {item.rating}
              </div>


              <p>
                "{item.review}"
              </p>


              <h3>
                {item.name}
              </h3>


            </motion.div>

          ))
        }


      </div>


    </section>

  );

}


export default Testimonials;