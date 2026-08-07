import "./VisitUs.css";
import { motion } from "framer-motion";


function VisitUs(){

  return(

    <section id="visit" className="visit">


      <motion.p
  className="section-tag"

  initial={{
    opacity:0,
    y:30
  }}

  whileInView={{
    opacity:1,
    y:0
  }}

  viewport={{
    once:true
  }}

  transition={{
    duration:.6
  }}
>
        FIND US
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
  Visit Chubby's
</motion.h2>




      <div className="visit-container">


        <motion.div

          className="visit-info"

          initial={{
            opacity:0,
            x:-40
          }}

          whileInView={{
            opacity:1,
            x:0
          }}
          viewport={{
  once:true
}}
          transition={{
  duration:.7
}}


        >


          <div className="visit-item">

            <h3>
              📍 Address
            </h3>

            <p>
              GF-02 Krupa, Rajhans Society, Aspire,
              HL College Road, near Punjab National Bank,
              Navrangpura, Ahmedabad, Gujarat 380006
            </p>

          </div>




          <div className="visit-item">

            <h3>
              🕒 Opening Hours
            </h3>

            <p>
              Mon - Fri:
              <br/>
              2:00 PM - 12:30 AM
              <br/><br/>

              Sat - Sun:
              <br/>
              12:30 PM - 12:30 AM
            </p>

          </div>




          <div className="visit-item">

            <h3>
              📞 Contact
            </h3>

            <p>
              +91 72757 27589
            </p>

          </div>




          <div className="visit-item">

            <h3>
              📱 Instagram
            </h3>

            <p>
              @chubbys.in
            </p>

          </div>


        </motion.div>





        <motion.div

          className="map-box"

          initial={{
            opacity:0,
            x:40
          }}

          whileInView={{
            opacity:1,
            x:0
          }}
          viewport={{
  once:true
}}
transition={{
  duration:.7
}}

        >

          <iframe
            title="Chubby's Location"
            src="https://www.google.com/maps?q=Chubby's%20The%20Dessert%20Studio%20Ahmedabad&output=embed"
            loading="lazy"
          ></iframe>


        </motion.div>


      </div>


    </section>

  );

}


export default VisitUs;