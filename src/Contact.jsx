import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Data:", formData);
    alert("Thanks for reaching out! We’ll get back to you soon 😊");
  };

  return (
    <div className="contact-container">
      <h3 className="text-white text-center my-3">Contact Form</h3>
      <div className="container py-5">
        <div className="row justify-content-center align-items-center">
          {/* Left Side Illustration / Info */}
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135789.png"
              alt="Contact illustration"
              className="img-fluid contact-img w-50 mb-4"
            />
            <h2 className="contact-title">Get in Touch 💬</h2>
            <p className="contact-text">
              Have questions about our VR classes? We’d love to hear from you!
            </p>
          </div>

          {/* Right Side Form */}
          <div className="col-md-6">
            <div className="card contact-card shadow-lg p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control"
                    name="message"
                    rows="4"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 contact-btn"
                >
                  Send Message 🚀
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
