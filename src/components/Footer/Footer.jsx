import "./Footer.css";


function Footer(){

  const scrollToSection = (id) => {

    document
      .querySelector(id)
      ?.scrollIntoView({
        behavior:"smooth"
      });

  };


  return(

    <footer className="footer">


      <div className="footer-brand">

        <h2>
          Chubby's
        </h2>

        <p>
          The Dessert Studio
        </p>

      </div>




      <div className="footer-links">


        <button onClick={() => scrollToSection("#home")}>
          Home
        </button>


        <button onClick={() => scrollToSection("#menu")}>
          Menu
        </button>


        <button onClick={() => scrollToSection("#reviews")}>
          Reviews
        </button>


        <button onClick={() => scrollToSection("#gallery")}>
          Gallery
        </button>


      </div>





      <div className="footer-social">

        <p>
          Follow us
        </p>

        <a 
          href="https://instagram.com/chubbys.in"
          target="_blank"
          rel="noreferrer"
          aria-label="Chubby's Instagram"
        >
          @chubbys.in
        </a>

      </div>





      <div className="footer-bottom">

        <p>
          © 2026 Chubby's. All Rights Reserved.
        </p>

      </div>



    </footer>

  );

}


export default Footer;