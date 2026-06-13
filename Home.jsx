function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">
            Discover Amazing Products
          </h1>

          <p className="lead">
            Shop the latest trends with unbeatable prices.
          </p>

          <button className="btn btn-warning btn-lg">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="container py-5">
        <h2 className="text-center mb-4">
          Shop By Category
        </h2>

        <div className="row g-4">

          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h4>Electronics</h4>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h4>Fashion</h4>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h4>Shoes</h4>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center shadow-sm">
              <div className="card-body">
                <h4>Accessories</h4>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Products */}
      <section className="container py-5">
        <h2 className="text-center mb-4">
          Featured Products
        </h2>

        <div className="row g-4">

          {[1, 2, 3, 4].map((item) => (
            <div className="col-md-3" key={item}>
              <div className="card shadow-sm h-100">

                <img
                  src="https://via.placeholder.com/300x250"
                  className="card-img-top"
                  alt="product"
                />

                <div className="card-body">
                  <h5>Product {item}</h5>

                  <p className="text-success fw-bold">
                    ₹{item * 1000}
                  </p>

                  <button className="btn btn-primary w-100">
                    Add To Cart
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Offer Banner */}
      <section className="bg-warning py-5">
        <div className="container text-center">
          <h2>Summer Sale 50% Off</h2>

          <p>
            Limited time offer on selected products.
          </p>

          <button className="btn btn-dark">
            Explore Deals
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container py-5 text-center">
        <h2>Subscribe To Newsletter</h2>

        <p>
          Get updates about new products and special offers.
        </p>

        <div className="row justify-content-center">
          <div className="col-md-6">

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter Your Email"
            />

            <button className="btn btn-success">
              Subscribe
            </button>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;