import "./NotFound.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCookieBite } from "react-icons/fa";

function NotFound() {
  return (
    <section className="notfound">

      <motion.div
        className="notfound-content"
        initial={{ opacity:0, y:40 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:.7 }}
      >

        <motion.div
          animate={{ y:[0,-12,0] }}
          transition={{
            repeat:Infinity,
            duration:3
          }}
        >
          <FaCookieBite className="cookie-icon"/>
        </motion.div>

        <h1>404</h1>

        <h2>Looks like someone took a bite out of this page.</h2>

        <p>
          The page you're looking for doesn't exist,
          but our desserts are always waiting for you.
        </p>

        <Link to="/">
          <button>
            Back to Home
          </button>
        </Link>

      </motion.div>

    </section>
  );
}

export default NotFound;