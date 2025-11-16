import React, { useState } from "react";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData, // Use the spread operator to copy the existing state
      [e.target.name]: e.target.value, // Update the specific field that changed
    });
  };

  const handleSubmit = (e) => {
    // Prevent the default browser action of reloading the page
    e.preventDefault();
    console.log("Registering with:", formData);
  };

  return (
    <div className="auth-container">
      <h2>Create Your Account</h2>
      <p>Join us to start creating your own short links!</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            name="name" // The 'name' attribute is crucial for our dynamic handler
            value={formData.name} // Bind value to the corresponding state property
            onChange={handleChange} // Connect the onChange handler
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            name="email" // 'name' attribute must match the state key
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Choose a strong password"
            name="password" // 'name' attribute must match the state key
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn">
          Register
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
