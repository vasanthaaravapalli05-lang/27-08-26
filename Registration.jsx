import React, { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    gender: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration Successful!");
    console.log(formData);
  };

  return (
    <div className="page">
      <div className="registration-card">

        {/* Heading */}
        <div className="heading">
          <div className="user-circle">👤</div>
          <h1>Registration Form</h1>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <label>Name</label>
          <div className="input-box">
            <span>♙</span>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <label>Email</label>
          <div className="input-box">
            <span>✉</span>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <label>Password</label>
          <div className="input-box">
            <span>♙</span>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Confirm Password */}
          <label>Confirm Password</label>
          <div className="input-box">
            <span>♙</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <label>Phone Number</label>
          <div className="input-box">
            <span>⌕</span>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Gender */}
          <label>Gender</label>
          <div className="input-box">
            <span>♙</span>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Register Button */}
          <button type="submit" className="register-btn">
            👤⁺ &nbsp; Register
          </button>

        </form>

        {/* Login */}
        <p className="login-text">
          Already have an account?{" "}
          <a href="#">Login</a>
        </p>

      </div>
    </div>
  );
}

export default Registration;