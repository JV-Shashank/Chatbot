
import { useState } from "react";
import "./MensCollection.css";

const categories = [
    {
        name: "Chains",
        german: "Ketten",
        description: "Premium gold and silver chains for men.",
        image: "https://punjabjewellers.ca/cdn/shop/collections/MensChains_4b85833f-7ebd-4805-94da-d77c54ddc606.png?v=1778230662"
    },
    {
        name: "Bracelets",
        german: "Armbänder",
        description: "Elegant bracelets for everyday style.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjCzidhKFK824S8z3NKhhKphEmUZVvil1roMJ1TztOAmaDSitQq3QNIqcT&s=10"
    },
    {
        name: "Earrings",
        german: "Ohrringe",
        description: "Modern and stylish earrings.",
        image: "https://www.pngjewellers.com/cdn/shop/files/GIGE106_C_20.jpg?v=1773035815"
    },
    {
        name: "Rings",
        german: "Ringe",
        description: "Discover classic and contemporary rings.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEXuoxdHEZfBgC1rgAMUQfrwFvQb4dC4D6fQygNhEy8BMtdcRBWor5oT4&s=10"
    },
    {
        name: "Pendants",
        german: "Anhänger",
        description: "Unique pendants for your personal style.",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85"
    }
    ];

    const products = [
    {
        id: 1,
        name: "Classic Gold Chain",
        category: "Chains",
        metal: "Gold",
        price: "€299",
        image: "https://pcchandraindia.com/cdn/shop/files/ChatGPTImageAug8_2026_11_50_07AM_2_383x@3x.progressive.webp?v=1786170075"
    },
    {
        id: 2,
        name: "Silver Cuban Chain",
        category: "Chains",
        metal: "Silver",
        price: "€149",
        image: "https://i.etsystatic.com/27427449/r/il/3c3740/7724291700/il_fullxfull.7724291700_4tf1.jpg"
    },
    {
        id: 3,
        name: "Gold Link Bracelet",
        category: "Bracelets",
        metal: "Gold",
        price: "€189",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuEUzgXQU61JFLKVxyACx-8hM-zlAftL5S2jNv05M5wCFKlPrF5J1q21F0&s=10"
    },
    {
        id: 4,
        name: "Silver Men's Bracelet",
        category: "Bracelets",
        metal: "Silver",
        price: "€99",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6-QWPj9wMFB-i3A1MPwcH_xEE5Pe7gXaHVJxnoX5dGg&s"
    },
    {
        id: 5,
        name: "Gold Stud Earrings",
        category: "Earrings",
        metal: "Gold",
        price: "€89",
        image: "https://i.ebayimg.com/images/g/TKIAAOSwygVnWqek/s-l400.jpg"
    },
    {
        id: 6,
        name: "Silver Hoop Earrings",
        category: "Earrings",
        metal: "Silver",
        price: "€69",
        image: "https://i.etsystatic.com/21729963/r/il/001e25/4023953435/il_fullxfull.4023953435_ansy.jpg"
    },
    {
        id: 7,
        name: "Gold Signet Ring",
        german: "Goldener Herrenring",
        category: "Rings",
        metal: "Gold",
        price: "€219",
        image: "https://m.media-amazon.com/images/I/81ovhcQPAbL._AC_UY1000_.jpg"
    },
    {
        id: 8,
        name: "Silver Men's Ring",
        german: "Silberner Herrenring",
        category: "Rings",
        metal: "Silver",
        price: "€119",
        image: "https://i.ebayimg.com/images/g/uPIAAOSwX1Nmcy4k/s-l1200.jpg"
    },
    {
        id: 9,
        name: "Gold Pendant",
        german: "Goldener Anhänger",
        category: "Pendants",
        metal: "Gold",
        price: "€129",
        image: categories[4].image
    },
    {
        id: 10,
        name: "Silver Pendant",
        german: "Silberner Anhänger",
        category: "Pendants",
        metal: "Silver",
        price: "€79",
        image: "https://www.slikk.club/_next/image?url=https%3A%2F%2Fcdn1.slikkclub.com%2Fproduct%2F1080x724%2Fimage_c36737f6508a481ea5f240dbdfcee8be.webp&w=3840&q=75"
    }
];

function MensCollection() {
    const [metal, setMetal] = useState("All");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [cart, setCart] = useState([]);

    const filteredProducts = products.filter((product) => {
        const matchesMetal =
        metal === "All" || product.metal === metal;

        const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

        return matchesMetal && matchesCategory;
    });

    return (
        <div className="mens-page">

            <button
                className="back-home-btn"
                onClick={() => {
                    window.history.pushState({}, "", "/");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                }}
                >
                ←
            </button>

        {/* HERO SECTION */}
        <section className="mens-hero">
            <div className="mens-hero-content">
            <p className="mens-subtitle">
                GOLD PALACE EXCLUSIVE COLLECTION
            </p>

            <h1>
                THE ART OF
                <br />
                <span>MEN'S JEWELLERY</span>
            </h1>

            <p>
                Discover timeless gold and silver jewellery
                designed for the modern gentleman.
            </p>

            <a href="#mens-products" className="mens-btn">
                EXPLORE COLLECTION
            </a>
            </div>
        </section>

        {/* CATEGORY SECTION */}
        <section className="mens-categories">
            <div className="mens-heading">
            <span>DISCOVER YOUR STYLE</span>
            <h2>Men's Collections</h2>
            <p>Luxury meets timeless craftsmanship.</p>
            </div>

            <div className="mens-category-grid">
            {categories.map((category) => (
                <button
                key={category.name}
                className="mens-category-card"
                style={{
                    backgroundImage: `linear-gradient(
                    to top,
                    rgba(0,0,0,0.9),
                    rgba(0,0,0,0.05)
                    ), url("${category.image}")`
                }}
                onClick={() => {
                    setSelectedCategory(category.name);
                    document
                    .getElementById("mens-products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                >
                <h3>{category.name}</h3>
                <span>{category.german}</span>
                <p>{category.description}</p>
                </button>
            ))}
            </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section className="mens-products" id="mens-products">
            <div className="mens-heading">
            <span>PREMIUM SELECTION</span>
            <h2>Gold & Silver Jewellery</h2>
            <p>Explore our exclusive men's jewellery.</p>
            </div>

            {/* METAL FILTER */}
            <div className="mens-filter">
            {["All", "Gold", "Silver"].map((item) => (
                <button
                key={item}
                className={metal === item ? "active" : ""}
                onClick={() => setMetal(item)}
                >
                {item}
                </button>
            ))}
            </div>

            {/* CATEGORY FILTER */}
            <div className="mens-category-filter">
            <button
                className={selectedCategory === "All" ? "active" : ""}
                onClick={() => setSelectedCategory("All")}
            >
                All
            </button>

            {categories.map((category) => (
                <button
                key={category.name}
                className={
                    selectedCategory === category.name ? "active" : ""
                }
                onClick={() => setSelectedCategory(category.name)}
                >
                {category.name}
                </button>
            ))}
            </div>

            {/* PRODUCT CARDS */}
            <div className="mens-product-grid">
            {filteredProducts.map((product) => (
                <div className="mens-product-card" key={product.id}>
                <div className="mens-product-image">
                    <img src={product.image} alt={product.name} />
                    <span>{product.metal}</span>
                </div>

                <div className="mens-product-info">
                    <small>
                    {product.category === "Rings"
                        ? "Ringe"
                        : product.category === "Pendants"
                        ? "Anhänger"
                        : product.category}
                    </small>

                    <h3>{product.name}</h3>

                    {product.german && (
                    <p className="mens-german">{product.german}</p>
                    )}

                    <div className="mens-product-bottom">
                    <strong>{product.price}</strong>

                    <button
                        onClick={() =>
                        setCart((previous) => [...previous, product])
                        }
                    >
                        Add +
                    </button>
                    </div>
                </div>
                </div>
            ))}
            </div>

            {filteredProducts.length === 0 && (
            <p className="mens-empty">No products found.</p>
            )}

        </section>

        <section className="women-intro women-about">
            <p>GOLD PALACE</p>
            <h2>CELEBRATE YOUR ELEGANCE</h2>
            <p>
            At Gold Palace, we believe every woman deserves jewellery
            that reflects her unique personality. Our gold and silver
            collections bring together traditional craftsmanship
            and contemporary elegance.
            </p>
        </section>


        </div>
    );
}

export default MensCollection;
