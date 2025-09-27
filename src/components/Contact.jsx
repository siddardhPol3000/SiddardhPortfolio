import { useState } from 'react'
import "../Styles/Contact.css"; // optional, if you want custom styling

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
    console.log("Form Data: ", formData);
    alert("Message sent! (Currently just logging to console)");

    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className='contact-container'>
      <div className='contact-card'>
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <label>Full Name</label>
            <input 
              type="text"
              name='name'
              value={formData.name}
              placeholder='Enter your name'
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Email</label>
            <input 
              type="text"
              name='email'
              value={formData.email}
              placeholder='Enter your email'
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Message</label>
            <textarea 
              name="message"
              value={formData.message}
              placeholder='Write your message'
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type='submit' className='submit-btn'>Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
