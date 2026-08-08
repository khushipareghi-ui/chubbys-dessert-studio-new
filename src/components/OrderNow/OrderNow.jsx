
import "./OrderNow.css";

function OrderNow() {
  return (
    <section className="order-now" id="order">
      <div className="order-now-content">
        <span className="order-eyebrow">CRAVING SOMETHING SWEET?</span>

        <h2>Order Your Favourites 🍪</h2>

        <p>
          Your Chubby’s favourites are just a few clicks away.
          Choose your favourite delivery platform and enjoy!
        </p>

        <div className="order-buttons">
          <a
            href="https://zomato.onelink.me/xqzv/t6iwjjge"
            target="_blank"
            rel="noopener noreferrer"
            className="order-button zomato"
          >
            Order on Zomato
          </a>

          <a
            href="https://www.swiggy.com/city/ahmedabad/chubbys-the-dessert-studio-navrangpura-rest1336212"
            target="_blank"
            rel="noopener noreferrer"
            className="order-button swiggy"
          >
            Order on Swiggy
          </a>
        </div>
      </div>
    </section>
  );
}

export default OrderNow;

