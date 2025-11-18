import React, { useState } from "react";
import back from "./assets/VR-background-edited.jpg";
function UserRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    grade: "",
    email: "",
    parentEmail: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Data:", formData);
    alert("Registration Successful! Welcome to VR Learn 🎓");
  };

  return (
    <div
      className="register-container container-fluid d-flex justify-content-center align-items-center min-vh-100"
      style={{
        backgroundImage: `url(${back})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="register-card container w-50 p-4">
        <h1 className="register-title">Join VR Learn 🕶️</h1>
        <p className="register-subtitle">
          Step into the world of fun, interactive learning!
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Grade / Class</label>
            <input
              type="text"
              name="grade"
              placeholder="e.g. Grade 5"
              value={formData.grade}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Student Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter student email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Parent Email</label>
            <input
              type="email"
              name="parentEmail"
              placeholder="Enter parent email"
              value={formData.parentEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Register Now 🚀
          </button>
        </form>

        <p className="footer-text">
          Already registered? <a href="/">Login here</a>
        </p>
      </div>
    </div>
  );
}

export default UserRegistration;
