import React, { useRef } from "react";
import emailjs from "emailjs-com"; //https://dashboard.emailjs.com/admin

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_8e6ukdp", // From your EmailJS account
        "template_bj2p9za", // From your EmailJS account
        form.current,
        "pOzeFBQQKrsnx6wQT" // From your EmailJS account
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("Message sent successfully!");
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send the message!");
        }
      );
  };

  return (
    <>
      <div className="contact">
        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <label htmlFor="from_name">Name:</label>
          <input
            type="text"
            name="from_name"
            id="from_name"
            placeholder="Enter your name"
            className="input-field"
            required
          />

          <label htmlFor="from_email">Email:</label>
          <input
            type="email"
            name="from_email"
            id="from_email"
            placeholder="Enter your email"
            className="input-field"
            required
          />

          <label htmlFor="message">Message:</label>
          <textarea
            name="message"
            id="message"
            placeholder="Enter your message and the email or phone number where we can reach you."
            className="textarea-field"
            required
          />

          <button type="submit" className="submit-btn">
            Send
          </button>
        </form>
      </div>
    </>
  );
};

export default Contact;
