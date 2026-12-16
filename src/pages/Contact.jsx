
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle
} from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    className: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

 
async function handleSubmit(e) {
  e.preventDefault();

  if (!/^[0-9]{10}$/.test(form.phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  try {
    const response = await fetch("https://formspree.io/f/xoewlljy", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name: form.name,
        phone: form.phone,
        class: form.className,
        message: form.message
      })
    });

    const result = await response.json();

    if (response.ok && result.ok !== false) {
      setSubmitted(true);
      setForm({
        name: "",
        phone: "",
        className: "",
        message: ""
      });
    } else {
      alert("Unable to submit enquiry. Please try again.");
    }
  } catch (error) {
    console.error("Enquiry submission error:", error);
    alert("Network error. Please try again.");
  }
}


  return (
    <>
      <style>{`
        .contact-page {
          color: #26352c;
          overflow: hidden;
        }

        .contact-hero {
          background: #f0f8ed;
          padding: 75px 24px;
          text-align: center;
        }

        .contact-hero span {
          color: #16834a;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .contact-hero h1 {
          color: #164b30;
          font-size: clamp(32px, 5vw, 48px);
          margin: 12px 0;
        }

        .contact-hero p {
          color: #647268;
          max-width: 600px;
          margin: auto;
          line-height: 1.8;
        }

        .contact-section {
          padding: 75px 24px;
          background: #fff;
        }

        .contact-container {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 45px;
        }

        .contact-info h2,
        .contact-form h2 {
          color: #164b30;
          font-size: 28px;
          margin: 0 0 15px;
        }

        .contact-info > p {
          color: #718078;
          line-height: 1.8;
          font-size: 15px;
          margin-bottom: 30px;
        }

        .contact-item {
          display: flex;
          gap: 15px;
          margin-bottom: 25px;
          align-items: flex-start;
        }

        .contact-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #dcfce7;
          color: #16834a;
          border-radius: 12px;
        }

        .contact-item h3 {
          color: #164b30;
          font-size: 16px;
          margin: 2px 0 7px;
        }

        .contact-item p {
          color: #718078;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
        }

        .contact-form {
          background: #f7faf5;
          padding: 35px;
          border-radius: 18px;
        }

        .contact-form > p {
          color: #718078;
          font-size: 14px;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .contact-form label {
          display: block;
          color: #315a40;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          width: 100%;
          padding: 13px 14px;
          border: 1px solid #dce9de;
          border-radius: 8px;
          background: white;
          outline: none;
          font-family: inherit;
          font-size: 14px;
          margin-bottom: 19px;
          box-sizing: border-box;
        }

        .contact-form input:focus,
        .contact-form select:focus,
        .contact-form textarea:focus {
          border-color: #16834a;
        }

        .contact-form textarea {
          min-height: 110px;
          resize: vertical;
        }

        .contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: none;
          background: #16834a;
          color: white;
          padding: 14px 24px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          font-size: 14px;
        }

        .contact-submit:hover {
          background: #116638;
        }

        .contact-success {
          padding: 14px;
          background: #dcfce7;
          color: #166534;
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 14px;
          line-height: 1.6;
        }

        @media(max-width: 800px) {
          .contact-container {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 550px) {
          .contact-section {
            padding: 55px 20px;
          }

          .contact-form {
            padding: 24px 18px;
          }
        }
      `}</style>

      <main className="contact-page">

        <section className="contact-hero">
          <span>Get in Touch</span>
          <h1>Contact Us</h1>
          <p>
            We would be happy to hear from you.
            Contact us for school information and admission enquiries.
          </p>
        </section>

        <section className="contact-section">
          <div className="contact-container">

            <div className="contact-info">
              <h2>Let's Connect</h2>
              <p>
                Have questions about our school or admissions?
                Please get in touch with us.
              </p>

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={23} />
                </div>
                <div>
                  <h3>School Address</h3>
                  <p>School address will be updated soon.</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={23} />
                </div>
                <div>
                  <h3>Phone Number</h3>
                  <p>School phone number will be updated soon.</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={23} />
                </div>
                <div>
                  <h3>Email Address</h3>
                  <p>School email address will be updated soon.</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Clock size={23} />
                </div>
                <div>
                  <h3>School Hours</h3>
                  <p>Please contact the school for timings.</p>
                </div>
              </div>

            </div>

            <div className="contact-form">
              <h2>Admission Enquiry</h2>
              <p>
                Fill in the form below to make an enquiry.
              </p>

              {submitted && (
                <div className="contact-success">
                  Thank you for your enquiry! Your admission enquiry
                  has been successfully submitted. Our school will
                  contact you soon.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <label htmlFor="name">Parent's Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter parent's name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength="10"
                  placeholder="Enter 10-digit phone number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />

                <label htmlFor="className">Class Interested In</label>
                <select
                  id="className"
                  name="className"
                  value={form.className}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a class</option>
                  <option value="Nursery">Nursery</option>
                  <option value="LKG">LKG</option>
                  <option value="UKG">UKG</option>
                  <option value="Class 1">Class 1</option>
                  <option value="Class 2">Class 2</option>
                  <option value="Class 3">Class 3</option>
                  <option value="Class 4">Class 4</option>
                </select>

                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your enquiry..."
                  value={form.message}
                  onChange={handleChange}
                />

                <button type="submit" className="contact-submit">
                  Submit Enquiry <Send size={17} />
                </button>
              </form>
            </div>

          </div>
        </section>

      </main>
    </>
  );
}

export default Contact;
