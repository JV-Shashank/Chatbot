import "./App.css";

function Membership({ type }) {

  const isMonthly = type === "monthly";

  if (!isMonthly && type !== "premium") {
    return null;
  }

  const membership = isMonthly
    ? {
        title: "Gold Saver",
        price: "€10 onwards",
        offer: "50% OFF MAKING CHARGES",
        benefits: [
          "50% off eligible making charges.",
          "Birthday special offers.",
          "Reward points.",
          "Free jewellery cleaning.",
          "Exclusive member offers.",
          "Monthly renewal."
        ],
        conditions: [
          "Membership is billed monthly.",
          "Benefits apply only to eligible purchases.",
          "Membership must be active at checkout.",
          "Cancellation is available subject to subscription terms."
        ]
      }
    : {
        title: "Gold Premium",
        price: "€50 onwards",
        offer: "ZERO MAKING CHARGES",
        benefits: [
          "No making charges on eligible jewellery purchases.",
          "Birthday special offers.",
          "Enhanced reward points.",
          "Free jewellery cleaning.",
          "Exclusive premium member offers.",
          "Monthly renewal."
        ],
        conditions: [
          "Membership is billed monthly.",
          "Benefits apply only to eligible purchases.",
          "Membership must be active at checkout.",
          "Cancellation is available subject to subscription terms."
        ]
      };

  return (
    <div className={`membership-details-page ${type}`}>

      <div className="membership-details-content">



        <h1 style={{ color: "white" , fontSize: "65px" }}>
        Welcome to Gold Palace
        </h1>

        <button
        className="back-home-button"
        onClick={() => {
            window.history.pushState({}, "", "/");
            window.dispatchEvent(new PopStateEvent("popstate"));
        }}
        >
        🡸
        </button>

        <h2 style={ {fontSize: "45px" ,  color: "#dfb52c" }}>{membership.title}</h2>

        <h3>{membership.price}</h3>

        <div className="membership-offer">
          {membership.offer}
        </div>

        <div className="membership-info-grid">

          <div className="membership-info-card">
            <h3>Benefits</h3>

            <ul>
              {membership.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>

          <div className="membership-info-card">
            <h3>Conditions</h3>

            <ul>
              {membership.conditions.map((condition, index) => (
                <li key={index}>{condition}</li>
              ))}
            </ul>
          </div>

        </div>

        <button
          className="join-membership-button"
          onClick={() => alert("Thank you for your interest in Gold Palace Membership!")}
        >
          Join Membership
        </button>

      </div>
    </div>
  );
}

export default Membership;