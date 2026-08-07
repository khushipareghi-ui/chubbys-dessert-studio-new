import "./About.css";
import { motion } from "framer-motion";
import aboutImage from "../../assets/about-us.jpg";
function About(){

    return(

        <section id="about" className="about">

            <div className="about-container">


                <motion.div
                    className="about-content"

                    initial={{opacity:0, x:-60}}
                    whileInView={{opacity:1, x:0}}

                    viewport={{ once: true }}

transition={{
    duration: .8,
    ease: "easeOut"
}}
                >

                    <p className="about-tag">
                        ABOUT CHUBBY'S
                    </p>


                    <h2>
                        Crafted with love,
                        <br />
                        made to create moments.
                    </h2>


                    <p className="about-text">

    Every dessert at Chubby's is handcrafted using
    premium ingredients, thoughtful recipes, and
    a passion for creating unforgettable moments.

</p>

<p className="about-text">

    From gooey chunky cookies and creamy tiramisu
    to indulgent sundaes, churros, and milkshakes,
    every bite is made to bring comfort, joy,
    and a little celebration to your day.

</p>


                </motion.div>



                <motion.div

                    className="about-image"

                    initial={{opacity:0, x:60}}
                    whileInView={{opacity:1, x:0}}

                    viewport={{ once: true }}

transition={{
    duration: .8,
    ease: "easeOut"
}}

                >


                    <div className="about-image-card">

                        <img
                            src={aboutImage}
                            alt="People enjoying Chubby's desserts"
                        />

                    </div>


                </motion.div>


            </div>

        </section>

    );

}

export default About;