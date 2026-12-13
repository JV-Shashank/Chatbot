import React, { useState } from "react";
import "./App.css";
import Chatbot from "./Chatbot";
import Membership from "./Membership";
import MensCollection from "./MensCollection";
import WomensCollection from "./WomensCollection";

const categories = [
  {
    name: "Silver",
    image: "https://annachy-prod-assets.annachy.com/pims/products-v1/009699SILFRE1_2-image1_v1781520742425.webp",
  },
  {
    name: "Gold",
    image: "https://images.openai.com/static-rsc-4/hlu5oSLo7AHmdjGeVdlwYFF49M_mPBhR2uVOZ0zt5ulVLF4s8tVKqBPSa-EWnkCqcV2wAo6fHt1smrt9GUmxtQ7u1Y7W8_D0ZVK44VZ688_KVz5paEuJdyqbAqPtzM5QE3YWt5vqiKfzkghrecYAE2acgpdgCqgWe9DKobY2BbG44jGHMcHIOhsTGO81ejfY?purpose=fullsize",
  },
  {
    name: "Diamond",
    image: "https://images.openai.com/static-rsc-4/RV0WsBNyov0acy6KynljVz8848HUiRFV8es1MITxN_wvdDTigsiPkAdycYESjOm9QhNw0puIGXX1VSm3K1sCW7KjNrHTaFEQqE_95bEJrrMK-wdIVZRaqSRdXDHWGtyiK1FJUFC4A5DKv3SkBDE-2AGtROpaqOT0HIT5s1lOaU8654OlvA_1Qn9waNhRKiEJ?purpose=fullsize",
  },
];

const locations = [
  "Berlin",
  "Munich",
  "Hamburg",
  "Frankfurt",
  "Erlangen",
  "Stuttgart",
];





function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [searchText, setSearchText] = useState("");

  const [currentPath, setCurrentPath] = React.useState(
    window.location.pathname
  );

  React.useEffect(() => {
    const handleNavigation = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

    const params = new URLSearchParams(window.location.search);

    // Men's Collection
    if (currentPath === "/mens-collection") {
        return <MensCollection />;
    }

    // Women's Collection
    if (currentPath === "/womens-collection") {
        return <WomensCollection />;
    }

    // Membership
    if (currentPath === "/membership") {
        const params = new URLSearchParams(window.location.search);
        const type = params.get("type");

        if (type === "monthly") {
            return <Membership type="monthly" />;
        }

        if (type === "premium") {
            return <Membership type="premium" />;
        }

        return <Membership type={type} />;
    }




  return (
    <div className="website">

      <header className="navbar">
        <a href="#home" className="logo">✦ GOLD PALACE</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#locations">Locations</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="search-button">⌕</button>
        </div>
      </header>

      <section className="welcome" id="home">
        <p className="small-title">WELCOME TO</p>
        <h1>GOLD <span>PALACE</span></h1>
        <h2>Elegance in Every Creation</h2>
        <p>
          Discover timeless beauty with our exclusive
          Silver, Gold and Diamond collections.
        </p>
        <a href="#collections" className="gold-button">
          Explore Collections →
        </a>
      </section>

      <section className="collections" id="collections">
        <div className="section-title">
          <p>EXPLORE OUR WORLD</p>
          <h2>Our <span>Collections</span></h2>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.name}>
              <img src={category.image} alt={category.name} />
              <div className="category-info">
                <h3>{category.name}</h3>
                <span>Discover More →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="gender-collection" id="gender-collection">
        <div className="section-heading">
          <p>EXPLORE OUR STYLE</p>
          <h2>Collections for Everyone</h2>
        </div>

        <div className="gender-grid">
          <div className="gender-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEoDWc4e1qAgAbMZzxYqbw_pcMXmLNDBiY4oP2rwUdzZ-t5pXpGlLVh338&s=10"
              alt="Men's Collection"
            />
            <div className="gender-overlay">
              <h2>MEN'S COLLECTION</h2>
              <p>Discover timeless elegance</p>
              <button
                className="membership-button"
                onClick={() => {
                  window.history.pushState({}, "", "/mens-collection");
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
              >
                View More
              </button>
            </div>
          </div>

          <div className="gender-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjVIdQqRGkYV9Wypp6AR_emRBpyV8svPpYZtrtKeflJg&s"
              alt="Women's Collection"
            />
            <div className="gender-overlay">
              <h2>WOMEN'S COLLECTION</h2>
              <p>Elegance in every detail</p>

              <p>Discover timeless elegance</p>

              <button
                className="membership-button"
                onClick={() => {
                  window.history.pushState({}, "", "/womens-collection");
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
              >
                View More
              </button>

            </div>
          </div>
        </div>
      </section>

      <section className="membership-section">

        <div className="membership-heading">
          <span className="membership-subtitle">GOLD PALACE JEWELLERY</span>
          <h2>Gold Palace Membership</h2>
          <p>
            Choose your membership and enjoy exclusive benefits.
          </p>
        </div>

        <div className="membership-container">

          {/* Gold Saver */}
          <div className="membership-card saver-card">

            <div className="card-content">
              <span className="card-icon">♛</span>
              <h3>Gold Saver</h3>

              <h2 className="membership-price">Starts at €10</h2>
              <p className="membership-duration">Per Month</p>

              <div className="membership-benefit">
                50% OFF ON MAKING CHARGES
              </div>

              <button
                className="membership-button"
                onClick={() => {
                  window.history.pushState(
                    {},
                    "",
                    "/membership?type=monthly"
                  );
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
              >
                View More →
              </button>
            </div>

          </div>

          {/* Gold Premium */}
          <div className="membership-card premium-card">

            <div className="card-content">
              <span className="card-icon">♢</span>
              <h3>Gold Premium</h3>

              <h2 className="membership-price">Starts at €50</h2>
              <p className="membership-duration">Per Month</p>

              <div className="membership-benefit">
                NO MAKING CHARGES
              </div>

              <button
                className="membership-button"
                onClick={() => {
                  window.history.pushState(
                    {},
                    "",
                    "/membership?type=premium"
                  );
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
              >
                View More →
              </button>
            </div>

          </div>

        </div>

        <p className="membership-note">
          Experience exclusive jewellery privileges with Gold Palace.
        </p>

      </section>


      <section className="locations" id="locations">
        <div className="section-title">
          <p>VISIT US</p>
          <h2>Our <span>Locations</span></h2>
        </div>

        <div className="location-grid">
          {locations.map((location, index) => (
            <div className="location-card" key={location}>
              <span>0{index + 1}</span>
              <div>
                <h3>{location}</h3>
                <p>Visit our store</p>
              </div>
              <span className="location-icon">⌖</span>
            </div>
          ))}
        </div>
      </section>


          {/* Chatbot */}
        <Chatbot />

      {/* FOOTER */}
      <footer id="contact">
        <h2>Thank You!</h2>
        <p>Thank you for visiting Gold Palace.</p>
        <p>We look forward to welcoming you.</p>

        <div className="contact-email">
          <span>Contact Us</span>
          <a href="mailto:goldpalace@gmail.de">
            @  goldpalace@gmail.de
          </a>
        </div>

        <div className="footer-bottom">
          © 2026 Gold Palace. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default App;
