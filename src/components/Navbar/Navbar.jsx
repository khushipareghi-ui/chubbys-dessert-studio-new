import "./Navbar.css";
import { useState } from "react";

function Navbar() {

    const [open, setOpen] = useState(false);


    const closeMenu = () => {
        setOpen(false);
    };


    const scrollToVisit = () => {

        document
        .querySelector("#visit")
        ?.scrollIntoView({
            behavior:"smooth"
        });

        closeMenu();

    };


    return (

        <header className="navbar">


            <div className="logo">

                <h2>
                    Chubby's
                </h2>

                <span>
                    The Dessert Studio
                </span>

            </div>



            <button
                className={`menu-icon ${open ? "active" : ""}`}
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                aria-expanded={open}
            >

                <span></span>
                <span></span>
                <span></span>

            </button>




            <nav className={open ? "open" : ""}>

                <ul className="nav-links">


                    <li>
                        <a 
                            href="#home"
                            onClick={closeMenu}
                        >
                            Home
                        </a>
                    </li>



                    <li>
                        <a 
                            href="#about"
                            onClick={closeMenu}
                        >
                            Our Story
                        </a>
                    </li>



                    <li>
                        <a 
                            href="#menu"
                            onClick={closeMenu}
                        >
                            Menu
                        </a>
                    </li>



                    <li>
                        <a 
                            href="#reviews"
                            onClick={closeMenu}
                        >
                            Reviews
                        </a>
                    </li>



                    <li>
                        <a 
                            href="#gallery"
                            onClick={closeMenu}
                        >
                            Gallery
                        </a>
                    </li>


                </ul>

            </nav>




            <button
                className="reserve-btn"
                onClick={scrollToVisit}
            >
                Contact Us →
            </button>



        </header>

    );

}


export default Navbar;