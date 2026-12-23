function Hero() {
  const scrollToCollection = () => {
    document.getElementById("our-products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="label-line"></div>

        <p className="sub">AUTUMN/WINTER 2026</p>

        <h1>
          The Art of <br />
          <span>Timeless</span>
          <br />
          Elegance
        </h1>

        <div className="buttons">
          <button className="btn primary" onClick={scrollToCollection}>
            EXPLORE COLLECTION
          </button>

          <button className="btn outline" onClick={scrollToCollection}>
            NEW ARRIVALS
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
