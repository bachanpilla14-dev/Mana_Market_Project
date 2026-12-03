import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);

  const categories = [
    "Millets",
    "Pulses",
    "Native Rice",
    "Spices",
    "Traditional Foods",
    "Flours & Ready-to-Cook",
    "Seeds",
    "Nuts & Dry Fruits",
    "Edible Oils",
    "Traditional Snacks",
    "Village Fruits",
    "Native & Wild Tubers",
  ];

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      full_name: formData.get("full_name")?.trim(),
      email: formData.get("email")?.trim(),
      mobile: formData.get("mobile")?.trim(),
      password: formData.get("password"),
      role: role,
      address: formData.get("address")?.trim(),
      village_name: formData.get("village_name")?.trim() || "",
      product_category: formData.get("product_category") || "",
    };

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Registration failed.");
        return;
      }

      alert("Registration successful! Welcome to ManaMarket.");
      form.reset();
      setPage("home");
    } catch (error) {
      console.error("Registration error:", error);

      alert(
        "Backend connection failed. Please check that the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  function openRegistration(selectedRole) {
    setRole(selectedRole);
    setPage("register");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🌾 ManaMarket</h1>
        <p>Discover Our Native Foods</p>

        <nav>
          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("categories")}>
            Categories
          </button>

          <button onClick={() => openRegistration("customer")}>
            Customer Registration
          </button>

          <button onClick={() => openRegistration("seller")}>
            Seller Registration
          </button>
        </nav>
      </header>

      {page === "home" && (
        <main>
          <section className="hero">
            <h2>Discover Our Native Foods</h2>

            <p>
              Discover traditional foods from our villages
              and support local farmers and sellers.
            </p>

            <button onClick={() => setPage("categories")}>
              Explore Foods
            </button>

            <button
              onClick={() => openRegistration("seller")}
            >
              Become a Seller
            </button>
          </section>

          <section className="categories">
            <h2>Our Food Categories</h2>

            <div className="category-grid">
              {categories.map((category) => (
                <div className="category-card" key={category}>
                  <h3>{category}</h3>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {page === "categories" && (
        <main className="categories">
          <h2>Traditional Food Categories</h2>

          <div className="category-grid">
            {categories.map((category) => (
              <div className="category-card" key={category}>
                <h3>{category}</h3>
              </div>
            ))}
          </div>
        </main>
      )}

      {page === "register" && (
        <main className="form-container">
          <h2>
            {role === "customer"
              ? "Customer Registration"
              : "Seller Registration"}
          </h2>

          <p>
            {role === "customer"
              ? "Create your customer account."
              : "Register to sell your traditional products."}
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="full_name">Full Name</label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              placeholder="Enter your full name"
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="mobile">Mobile Number</label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="Enter 10-digit mobile number"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              minLength={8}
              placeholder="Create a password (minimum 8 characters)"
              required
            />

            {role === "seller" && (
              <>
                <label htmlFor="village_name">
                  Village Name
                </label>
                <input
                  id="village_name"
                  name="village_name"
                  type="text"
                  placeholder="Enter your village"
                />

                <label htmlFor="product_category">
                  Product Category
                </label>
                <select
                  id="product_category"
                  name="product_category"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select your product category
                  </option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </>
            )}

            <label htmlFor="address">
              {role === "seller"
                ? "Seller Address"
                : "Delivery Address"}
            </label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter your address"
              rows={3}
              required
            />

            <button type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : role === "customer"
                ? "Register as Customer"
                : "Register as Seller"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setPage("home")}
          >
            Back to Home
          </button>

          <p>
            {role === "customer"
              ? "Want to sell products? "
              : "Want to register as a customer? "}

            <button
              type="button"
              onClick={() =>
                openRegistration(
                  role === "customer" ? "seller" : "customer"
                )
              }
            >
              {role === "customer"
                ? "Register as Seller"
                : "Register as Customer"}
            </button>
          </p>
        </main>
      )}

      <footer>
        <p>
          © 2026 ManaMarket — Supporting Our Local Farmers
        </p>
      </footer>
    </div>
  );
}

export default App;