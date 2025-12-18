import React, { useState } from "react";
import axios from "axios";

function MiddleSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setMessage("All fields are required.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:3002/api/auth/signup", {
        username: name,
        email,
        password,
      });

      //  Store JWT token
      const token = res.data.token;
      localStorage.setItem("token", token);

      setMessage("Signup successful!");

      //  Redirect to dashboard app
      window.location.href = "http://localhost:5174/holdings";

      // clear input fields
      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row">
        {/* Left image section */}
        <div className="col-md-6 mb-4 mb-md-0 text-center">
          <img src="media/images/signup.png" style={{ width: "95%" }} alt="Signup" />
        </div>

        {/* Right form section */}
        <div className="col-md-6 px-5">
          <h1 className="mb-3">Signup now</h1>
          <p className="mb-4">Or track your existing application</p>

          <input
            className="form-control mb-3"
            style={{ width: "50%" }}
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="form-control mb-3"
            style={{ width: "50%" }}
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="form-control mb-3"
            style={{ width: "50%" }}
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="p-2 btn btn-primary fs-5 mb-3"
            style={{ width: "30%" }}
            onClick={handleSignup}
            disabled={loading}
          >
            {loading ? "Signing up..." : "Signup"}
          </button>

          {message && <p>{message}</p>}

          <p>
            By proceeding, you agree to the Zerodha{" "}
            <a href="#" style={{ textDecoration: "none" }}>terms</a> &{" "}
            <a href="#" style={{ textDecoration: "none" }}>privacy policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
export default MiddleSection;