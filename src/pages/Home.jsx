
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Palette,
  Heart,
  ShieldCheck,
  GraduationCap,
  Star,
  Users,
  Baby,
  Shapes
} from "lucide-react";

function Home() {
  return (
    <>
      <style>{`
        .home-page {
          color: #26352c;
          overflow: hidden;
        }

        .hero-section {
          background: #f0f8ed;
          padding: 85px 24px;
        }

        .hero-container {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
        }

        .hero-tag {
          display: inline-block;
          background: #dcfce7;
          color: #16834a;
          padding: 9px 17px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 22px;
        }

        .hero-content h1 {
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.15;
          color: #164b30;
          margin: 0 0 22px;
        }

        .hero-content h1 span {
          color: #ed9b19;
        }

        .hero-content p {
          color: #647268;
          font-size: 16px;
          line-height: 1.9;
          max-width: 520px;
          margin-bottom: 30px;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .hero-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          padding: 14px 23px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 14px;
          transition: 0.3s;
        }

        .hero-primary {
          background: #16834a;
          color: white;
        }

        .hero-primary:hover {
          background: #116638;
          transform: translateY(-3px);
        }

        .hero-secondary {
          border: 1px solid #16834a;
          color: #16834a;
        }

        .hero-secondary:hover {
          background: #dcfce7;
        }

        .hero-image {
          position: relative;
        }

        .hero-image img {
          width: 100%;
          height: 420px;
          object-fit: cover;
          border-radius: 25px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.12);
        }

        .hero-floating {
          position: absolute;
          bottom: 25px;
          left: -25px;
          background: white;
          padding: 17px 22px;
          border-radius: 14px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .hero-floating-icon {
          width: 43px;
          height: 43px;
          border-radius: 50%;
          background: #fff1d6;
          color: #e59a15;
          display: grid;
          place-items: center;
        }

        .hero-floating strong {
          display: block;
          color: #164b30;
          font-size: 14px;
        }

        .hero-floating small {
          color: #777;
          font-size: 12px;
        }

        .section {
          padding: 80px 24px;
        }

        .section-container {
          max-width: 1200px;
          margin: auto;
        }

        .section-heading {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 45px;
        }

        .section-label {
          color: #16834a;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .section-heading h2 {
          font-size: clamp(28px, 4vw, 38px);
          color: #164b30;
          margin: 13px 0;
        }

        .section-heading p {
          color: #718078;
          line-height: 1.8;
          font-size: 15px;
        }

        .welcome-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 55px;
          align-items: center;
        }

        .welcome-image img {
          width: 100%;
          height: 380px;
          object-fit: cover;
          border-radius: 20px;
        }

        .welcome-content h2 {
          font-size: 34px;
          color: #164b30;
          margin: 12px 0 20px;
        }

        .welcome-content p {
          color: #718078;
          font-size: 15px;
          line-height: 1.9;
          margin-bottom: 20px;
        }

        .welcome-points {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin: 25px 0;
        }

        .welcome-point {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 600;
          color: #315a40;
        }

        .welcome-point svg {
          color: #16834a;
          flex-shrink: 0;
        }

        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #16834a;
          font-weight: 700;
          text-decoration: none;
          margin-top: 10px;
        }

        .features-section {
          background: #f7faf5;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 23px;
        }

        .feature-card {
          background: white;
          padding: 32px 25px;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.04);
          transition: 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        }

        .feature-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          background: #dcfce7;
          color: #16834a;
          border-radius: 14px;
          margin-bottom: 20px;
        }

        .feature-card h3 {
          color: #164b30;
          font-size: 19px;
          margin-bottom: 12px;
        }

        .feature-card p {
          color: #718078;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .classes-section {
          background: white;
        }

        .classes-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 15px;
        }

        .class-card {
          text-align: center;
          padding: 27px 12px;
          border: 1px solid #e5eee6;
          border-radius: 15px;
          background: #fff;
          transition: 0.3s;
        }

        .class-card:hover {
          border-color: #16834a;
          transform: translateY(-5px);
        }

        .class-card svg {
          color: #e9a11c;
          margin-bottom: 12px;
        }

        .class-card h3 {
          color: #164b30;
          font-size: 17px;
          margin: 0;
        }

        .admission-section {
          padding: 70px 24px;
          background: #16834a;
          color: white;
          text-align: center;
        }

        .admission-section h2 {
          font-size: clamp(28px, 4vw, 40px);
          margin: 0 0 15px;
        }

        .admission-section p {
          max-width: 600px;
          margin: 0 auto 25px;
          line-height: 1.8;
          color: #e0f4e7;
          font-size: 15px;
        }

        .admission-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #f59e0b;
          color: white;
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 8px;
          font-weight: 700;
        }

        .admission-link:hover {
          background: #d97706;
        }

        @media(max-width: 850px) {
          .hero-container,
          .welcome-grid {
            grid-template-columns: 1fr;
          }

          .hero-image {
            margin-top: 15px;
          }

          .hero-floating {
            left: 12px;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .classes-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media(max-width: 550px) {
          .hero-section {
            padding: 55px 20px;
          }

          .hero-image img {
            height: 280px;
          }

          .section {
            padding: 60px 20px;
          }

          .welcome-image img {
            height: 270px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .classes-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .welcome-points {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="home-page">

        {/* Welcome Section */}
        <section className="section">
          <div className="section-container welcome-grid">

            <div className="welcome-image">
              <img
                src="/images/images.webp"
                alt="Young children enjoying school"
              />
            </div>

            <div className="welcome-content">
              <span className="section-label">Welcome to Our School</span>

              <h2>
                A Happy Place for Little Learners
              </h2>

              <p>
                At Nigamananda Saraswati Shishu Mandir, we believe
                every child has unique talents and abilities.
                Our aim is to provide a caring and encouraging
                environment where children can explore, learn
                and develop their potential.
              </p>

              <p>
                From Nursery to Class 4, we focus on building
                strong foundations for lifelong learning.
              </p>

              <div className="welcome-points">
                <div className="welcome-point">
                  <Heart size={18} /> Caring Environment
                </div>

                <div className="welcome-point">
                  <BookOpen size={18} /> Joyful Learning
                </div>

                <div className="welcome-point">
                  <ShieldCheck size={18} /> Moral Values
                </div>

                <div className="welcome-point">
                  <Palette size={18} /> Creative Activities
                </div>
              </div>

              <Link to="/about" className="text-link">
                Know More About Us <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </section>

        {/* Features Section */}
        <section className="section features-section">
          <div className="section-container">

            <div className="section-heading">
              <span className="section-label">What Makes Us Special</span>
              <h2>Learning Beyond Books</h2>
              <p>
                We encourage children to learn, discover,
                create and develop good habits from an early age.
              </p>
            </div>

            <div className="features-grid">

              <div className="feature-card">
                <div className="feature-icon">
                  <Baby size={28} />
                </div>
                <h3>Early Childhood Learning</h3>
                <p>
                  A joyful introduction to education through
                  age-appropriate activities and playful learning.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <BookOpen size={28} />
                </div>
                <h3>Strong Foundations</h3>
                <p>
                  Focus on reading, writing, numbers and
                  essential foundational skills.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Palette size={28} />
                </div>
                <h3>Creative Activities</h3>
                <p>
                  Drawing, colouring, storytelling and
                  activities that encourage imagination.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Heart size={28} />
                </div>
                <h3>Moral Education</h3>
                <p>
                  Encouraging kindness, respect, honesty
                  and good behaviour.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Users size={28} />
                </div>
                <h3>Social Development</h3>
                <p>
                  Helping children build friendships,
                  teamwork and communication skills.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <Shapes size={28} />
                </div>
                <h3>Learning by Doing</h3>
                <p>
                  Encouraging curiosity through simple
                  hands-on learning experiences.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Classes Section */}
        <section className="section classes-section">
          <div className="section-container">

            <div className="section-heading">
              <span className="section-label">Our Classes</span>
              <h2>A Journey from Little Steps to Big Dreams</h2>
              <p>
                We provide learning opportunities from Nursery
                through Class 4.
              </p>
            </div>

            <div className="classes-grid">
              {[
                "Nursery",
                "LKG",
                "UKG",
                "Class 1",
                "Class 2",
                "Class 3",
                "Class 4"
              ].map((item) => (
                <div className="class-card" key={item}>
                  <GraduationCap size={30} />
                  <h3>{item}</h3>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Admission Section */}
        <section className="admission-section">
          <h2>Give Your Child a Bright Beginning!</h2>

          <p>
            Start your child's learning journey with
            Nigamananda Saraswati Shishu Mandir.
            Contact us to know more about admissions.
          </p>

          <Link to="/contact" className="admission-link">
            Enquire About Admission <ArrowRight size={18} />
          </Link>
        </section>

      </main>
    </>
  );
}

export default Home;
