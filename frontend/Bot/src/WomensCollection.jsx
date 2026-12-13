
import { useState } from "react";
import "./WomensCollection.css";

const categories = [
    {
        name: "Necklace",
        subtitle: "Elegant Gold & Silver Necklaces",
        image: "https://media.istockphoto.com/id/1203020545/photo/indian-bridal-ethnic-jewellery-gold.jpg?s=612x612&w=0&k=20&c=mBV4Ij1FaiJkx82UwrMPkkjcOvHzucP5kRG9bwAVhik="
    },
    {
        name: "Bracelets",
        subtitle: "Beautiful Bracelets & Bangles",
        image: "https://media.istockphoto.com/id/2208148651/photo/stylish-gold-bangles-gold-plated-bangles-for-women-thick-gold-bangles-gold-jewelry-indian.jpg?s=612x612&w=0&k=20&c=gY1L7lms1_SzSbXPq0roTDZnLjMV4TSyYKKNmN2Mf1w="
    },
    {
        name: "Ohrringe",
        subtitle: "Earrings Collection",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9XP31DzeC36B2Avg0YkP1CNT6NjWF5j2eu2qo8JnV0EGiqr4j8PVdaZyC&s=10"
    },
    {
        name: "Rings",
        subtitle: "Exklusive Gold- und Silberringe",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsZ_32pwQbLLdHVmXl5KPk87ITpN1Zh1Xt1nLbOhUNVQ&s=10"
    },
    {
        name: "Pendants",
        subtitle: "Edle Anhänger für Damen",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2rKBxJP89DzXA0URb-9PEiFG3FcABiY3TLt20bdMZNw&s"
    },
    {
        name: "Ankle bracelets",
        subtitle: "Beautiful Gold & Silver Anklets",
        image: "https://i.etsystatic.com/24534712/r/il/6400b1/8312681377/il_fullxfull.8312681377_ccnf.jpg"
    }
    ];

    const products = [
    {
        id: 1,
        name: "Royal Gold Necklace",
        category: "Halsketten",
        metal: "Gold",
        price: "€899",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700"
    },
    {
        id: 2,
        name: "Silver Diamond Necklace",
        category: "Halsketten",
        metal: "Silver",
        price: "€499",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700"
    },
    {
        id: 3,
        name: "Golden Charm Bracelet",
        category: "Armbänder",
        metal: "Gold",
        price: "€399",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700"
    },
    {
        id: 4,
        name: "Silver Luxury Bracelet",
        category: "Armbänder",
        metal: "Silver",
        price: "€249",
        image: "https://drachensilber.de/cdn/shop/files/SS-547-armreif-925-silber-damen-leicht.jpg?v=1779386688&width=1200"
    },
    {
        id: 5,
        name: "Golden Pearl Earrings",
        category: "Ohrringe",
        metal: "Gold",
        price: "€299",
        image: "https://static.vecteezy.com/system/resources/thumbnails/069/545/276/small/elegant-gold-earrings-with-sparkling-stones-on-golden-silk-free-photo.jpg"
    },
    {
        id: 6,
        name: "Silver Diamond Earrings",
        category: "Ohrringe",
        metal: "Silver",
        price: "€199",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGngZNI9fdT80BINKi-w0N5Kx5ejKir1zjDc1gbnWzc6KPYbcNDLtxjSBj&s=10"
    },
    {
        id: 7,
        name: "Royal Diamond Ring",
        category: "Ringe",
        metal: "Gold",
        price: "€599",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvu1RO4xMrTukGVvMYIfNdULg7Vunb9s1dh51zNK_uXUpfDXEcjpkoKNvY&s=10"
    },
    {
        id: 8,
        name: "Silver Elegant Ring",
        category: "Ringe",
        metal: "Silver",
        price: "€299",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGVd5e3WgBeUGwH9Ol_0ZI0q05Tk_t4BcpeIFw1j7jlCNvXF0Ys1Fg8ek&s=10"
    },

];

    function WomensCollection() {
        const [metal, setMetal] = useState("All");
        const [activeCategory, setActiveCategory] = useState("All");

        const filteredProducts = products.filter((product) => {
            return (
            (metal === "All" || product.metal === metal) &&
            (activeCategory === "All" ||
                product.category === activeCategory)
            );
        });

        const selectCategory = (category) => {
            setActiveCategory(category);
            setMetal("All");

            document.getElementById("women-products")?.scrollIntoView({
            behavior: "smooth"
            });
        };

    return (
        <div className="women-website">


            <button
                className="back-home-btn"
                onClick={() => {
                    window.history.pushState({}, "", "/");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                }}
                >
                ←
            </button>

        {/* WOMEN HERO */}
        <section className="women-hero">
            <div className="women-hero-content">
            <p>THE WOMEN'S COLLECTION</p>

            <h1>
                BEAUTY IN <br />
                <span>EVERY DETAIL</span>
            </h1>

            <h3>
                Timeless Jewellery. Endless Elegance.
            </h3>

            <p className="women-description">
                Discover our exclusive collection of women's
                gold and silver jewellery. From stunning necklaces
                to beautiful diamond rings, find the perfect
                jewellery for every occasion.
            </p>

            <button
                onClick={() =>
                document.getElementById("women-collections")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
            >
                EXPLORE COLLECTION →
            </button>
            </div>
        </section>

        {/* INTRODUCTION */}
        <section className="women-intro">
            <p>GOLD PALACE EXCLUSIVE</p>
            <h2>WOMEN'S LUXURY COLLECTION</h2>

            <div className="women-line"></div>

            <p>
            Jewellery is more than an accessory. It is an expression
            of elegance, beauty and individuality. Explore our
            carefully selected gold and silver collections,
            designed to make every moment special.
            </p>
        </section>

        {/* CATEGORY SECTION */}
        <section className="women-categories" id="women-collections">

            <div className="women-heading">
            <p>DISCOVER YOUR STYLE</p>
            <h2>EXPLORE OUR COLLECTIONS</h2>
            </div>

            <div className="women-category-grid">
            {categories.map((category) => (
                <div
                key={category.name}
                className="women-category-card"
                style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,.9), transparent 80%), url(${category.image})`
                }}
                onClick={() => selectCategory(category.name)}
                >
                <div>
                    <h3>{category.name}</h3>
                    <p>{category.subtitle}</p>
                    <span>DISCOVER MORE →</span>
                </div>
                </div>
            ))}
            </div>
        </section>

        {/* PRODUCT SECTION */}
        <section className="women-products-section" id="women-products">

            <div className="women-heading">
            <p>HANDPICKED FOR YOU</p>
            <h2>OUR JEWELLERY</h2>
            </div>

            {/* METAL FILTER */}
            <div className="women-filters">
            {["All", "Gold", "Silver"].map((item) => (
                <button
                key={item}
                className={metal === item ? "active" : ""}
                onClick={() => {
                    setMetal(item);
                    setActiveCategory("All");
                }}
                >
                {item}
                </button>
            ))}
            </div>

            {/* CATEGORY FILTER */}
            <div className="women-filters women-category-filters">
            {["All", ...categories.map((c) => c.name)].map((item) => (
                <button
                key={item}
                className={activeCategory === item ? "active" : ""}
                onClick={() => setActiveCategory(item)}
                >
                {item}
                </button>
            ))}
            </div>

            {/* PRODUCT CARDS */}
            <div className="women-product-grid">
            {filteredProducts.map((product) => (
                <div className="women-product-card" key={product.id}>

                <div className="women-product-image">
                    <img src={product.image} alt={product.name} />
                    <span>{product.metal}</span>
                </div>

                <div className="women-product-info">
                    <p>{product.category}</p>
                    <h3>{product.name}</h3>

                    <div className="women-product-bottom">
                    <strong>{product.price}</strong>

                    <button
                        onClick={() =>
                        alert(`${product.name} - ${product.price}`)
                        }
                    >
                        VIEW DETAILS →
                    </button>
                    </div>
                </div>

                </div>
            ))}
            </div>

            {filteredProducts.length === 0 && (
            <p className="women-empty">
                No products available in this category.
            </p>
            )}
        </section>

        {/* FEATURE BANNER */}
        <section className="women-banner">
            <div>
            <p>THE ART OF ELEGANCE</p>
            <h2>MAKE EVERY MOMENT SHINE</h2>
            <p>
                Celebrate life's special moments with the beauty
                of gold and silver jewellery.
            </p>

            <button
                onClick={() => {
                setMetal("Gold");
                setActiveCategory("All");
                document.getElementById("women-products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
            >
                EXPLORE GOLD COLLECTION →
            </button>
            </div>
        </section>

        {/* FINAL INTRO */}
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

export default WomensCollection;
