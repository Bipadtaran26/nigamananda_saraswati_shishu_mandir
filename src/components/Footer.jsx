import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail
} from "lucide-react";

function Footer() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "7C43+H26, Baratar, Sundradi, West Bengal 723102"
  )}`;

  return (
    <>
      <style>{`
        .school-footer {
          background: #123c2a;
          color: #ffffff;
          padding: 60px 24px 20px;
        }

        .footer-container {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr;
          gap: 50px;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }

        .footer-logo {
          width: 48px;
          height: 48px;
          border-radius: 10px;
          background: #f59e0b;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .footer-brand h2 {
          font-size: 20px;
          margin: 0;
        }

        .footer-description {
          color: #cbd5d0;
          font-size: 14px;
          line-height: 1.8;
          max-width: 380px;
        }

        .footer-column h3 {
          font-size: 17px;
          margin: 0 0 22px;
          color: #fbbf24;
        }

        .footer-column a {
          display: block;
          color: #cbd5d0;
          text-decoration: none;
          margin-bottom: 14px;
          font-size: 14px;
          transition: 0.3s;
        }

        .footer-column a:hover {
          color: #fbbf24;
          padding-left: 5px;
        }

        .footer-contact p {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: #cbd5d0;
          font-size: 14px;
          margin-bottom: 18px;
          line-height: 1.6;
        }

        .footer-contact a {
          display: inline;
          margin-bottom: 0;
          padding-left: 0;
        }

        .footer-contact a:hover {
          color: #fbbf24;
          padding-left: 0;
          text-decoration: underline;
        }

        .footer-contact svg {
          color: #fbbf24;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-social {
          display: flex;
          gap: 14px;
          margin-top: 20px;
        }

        .footer-social a {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 45px auto 0;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.15);
          text-align: center;
          color: #aebdb4;
          font-size: 13px;
        }

        @media(max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .school-footer {
            padding: 45px 22px 20px;
          }
        }
      `}</style>

      <footer className="school-footer">
        <div className="footer-container">

          <div>
            <div className="footer-brand">
              <h2>Nigamananda Saraswati<br />Shishu Mandir</h2>
            </div>

            <p className="footer-description">
              Welcome to Nigamananda Saraswati Shishu Mandir.
              We believe in nurturing young minds through quality
              education, moral values, discipline and creativity.
            </p>

            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                f
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>Contact Information</h3>

            <p>
              <MapPin size={19} />
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                7C43+H26, Baratar, Sundradi, West Bengal 723102
              </a>
            </p>

            <p>
              <Phone size={19} />
              <span>+919932836458</span>
            </p>

            <p>
              <Mail size={19} />
              <span>Email address will be updated soon.</span>
            </p>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Nigamananda Saraswati Shishu Mandir.
          All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer;