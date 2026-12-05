
import React, { useState } from "react";
import "./Contact.css";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const recipient = "neerajpatel2705@gmail.com";

        const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
            formData.subject
        )}&body=${encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;

        window.location.href = mailtoLink;
    };

    return (
        <section className="contact-page">

            <div className="contact-wrapper">


                <div className="contact-header">

                    <span className="contact-subtitle">
                        GET IN TOUCH
                    </span>

                    <h1>
                        Contact <span>Me</span>
                    </h1>

                    <p>
                        Have a project in mind or want to discuss something?
                        Feel free to get in touch. I'd love to hear from you!
                    </p>

                </div>

               

                <div className="contact-container">


                    <div className="contact-info">

                        <h2>Let's Connect</h2>

                        <p className="contact-info-description">
                            I'm always open to discussing new projects,
                            creative ideas, and opportunities to be part
                            of your vision.
                        </p>

                        <div className="contact-info-list">

                            <div className="contact-info-item">
                                <div className="contact-icon">
                                    ✉
                                </div>

                                <div>
                                    <h3>Email</h3>
                                    <p className="content-text">neerajpatel2705@gmail.com</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-icon">
                                    ☎
                                </div>

                                <div>
                                    <h3>Phone</h3>
                                    <p className="content-text">+91 9284490496</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-icon">
                                    📍
                                </div>

                                <div>
                                    <h3>Location</h3>
                                    <p className="content-text">Mumbai, Maharashtra, India</p>
                                </div>
                            </div>

                        </div>

                        <div className="contact-social">

                            <h3>Follow Me</h3>

                            <div className="contact-social-links">

                                <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GitHub
                                </a>

                                <a
                                    href="https://www.linkedin.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    LinkedIn
                                </a>

                                <a
                                    href="https://www.instagram.com/neeraj_patel275?igsh=MWVKcm9ieW4waWE4bg=="
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Instagram
                                </a>

                            </div>

                        </div>

                    </div>

                    {/* Contact Form */}

                    <div className="contact-form-container">

                        <h2>Send Me a Message</h2>

                        <p className="contact-form-description">
                            Fill out the form below and I'll get back to you.
                        </p>

                        <form
                            className="contact-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="contact-input-group">

                                <label htmlFor="contact-name">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    id="contact-name"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="contact-input-group">

                                <label htmlFor="contact-email">
                                    Your Email
                                </label>

                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="contact-input-group">

                                <label htmlFor="contact-subject">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    id="contact-subject"
                                    name="subject"
                                    placeholder="Enter subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="contact-input-group">

                                <label htmlFor="contact-message">
                                    Your Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message here..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>

                            </div>

                            <button
                                type="submit"
                                className="contact-submit-btn"
                            >
                                Send Message <span>➜</span>
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Contact;
