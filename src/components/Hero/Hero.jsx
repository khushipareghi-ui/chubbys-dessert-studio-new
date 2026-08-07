import "./Hero.css";
import { motion } from "framer-motion";
import cookieHero from "../../assets/cookie-hero1.webp";

function Hero() {

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (

    <section id="home" className="hero">

      {/* Background Elements */}
      <div className="hero-bg-glow"></div>
      <div className="hero-bg-circle one"></div>
      <div className="hero-bg-circle two"></div>

      {/* LEFT */}

      <div className="hero-left">

        <motion.p
          className="hero-tag"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
        >
          PREMIUM DESSERT EXPERIENCE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
        >
          Crafted
          <br />
          to Melt
          <br />
          Hearts.
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .45 }}
        >
          Every dessert is handcrafted to create moments worth
          celebrating. Fresh ingredients, bold flavours and
          unforgettable experiences.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .7 }}
        >

          <button
            className="primary"
            onClick={() => scrollToSection("#menu")}
          >
            Explore Collection
          </button>

          <button
            className="secondary"
            onClick={() => scrollToSection("#reviews")}
          >
            Customer Reviews
          </button>

        </motion.div>

      </div>



      {/* RIGHT */}

      <div className="hero-right">

        <div className="spotlight"></div>

        <motion.div
          className="dessert-stage"
          initial={{ opacity: 0, scale: .85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: .8,
            delay: .4
          }}
        >

          <div className="dessert">

            <img
              src={cookieHero}
              alt="Signature Chunky Cookie"
              className="hero-cookie"
              draggable="false"
            />

          </div>

        </motion.div>

      </div>

    </section>

  );
}

export default Hero;