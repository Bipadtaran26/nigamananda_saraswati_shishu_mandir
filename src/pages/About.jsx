
import { Link } from "react-router-dom";
import {
  BookOpen,
  Heart,
  ShieldCheck,
  Palette,
  Users,
  GraduationCap,
  ArrowRight,
  Star
} from "lucide-react";

function About() {
  return (
    <>
    <style>{`
  .about-page {
    color: #26352c;
    overflow: hidden;
  }

  .about-hero {
    background: #f0f8ed;
    padding: 75px 24px;
    text-align: center;
  }

  .about-hero h1 {
    color: #164b30;
    font-size: clamp(32px, 5vw, 48px);
    margin: 12px 0;
  }

  .about-hero p {
    max-width: 650px;
    margin: auto;
    color: #647268;
    line-height: 1.8;
    font-size: 15px;
  }

  .about-label {
    color: #16834a;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .about-section {
    padding: 75px 24px;
  }

  .about-container {
    max-width: 1150px;
    margin: auto;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 55px;
    align-items: center;
  }

  .about-image img {
    width: 100%;
    height: 390px;
    object-fit: cover;
    border-radius: 20px;
  }

  .about-content h2 {
    color: #164b30;
    font-size: clamp(27px, 4vw, 36px);
    margin: 12px 0 20px;
  }

  .about-content p {
    color: #718078;
    line-height: 1.9;
    font-size: 15px;
    margin-bottom: 17px;
  }

  .about-values {
    background: #f7faf5;
  }

  .about-heading {
    text-align: center;
    margin-bottom: 40px;
  }

  .about-heading h2 {
    color: #164b30;
    font-size: clamp(27px, 4vw, 36px);
    margin: 12px 0;
  }

  .about-heading p {
    color: #718078;
    line-height: 1.8;
  }

  .values-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }

  .value-card {
    background: white;
    padding: 30px 24px;
    border-radius: 16px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.04);
  }

  .value-icon {
    width: 55px;
    height: 55px;
    display: grid;
    place-items: center;
    background: #dcfce7;
    color: #16834a;
    border-radius: 14px;
    margin-bottom: 18px;
  }

  .value-card h3 {
    color: #164b30;
    margin-bottom: 12px;
    font-size: 19px;
  }

  .value-card p {
    color: #718078;
    font-size: 14px;
    line-height: 1.8;
    margin: 0;
  }

  .about-classes {
    text-align: center;
  }

  .about-classes h2 {
    color: #164b30;
    font-size: 32px;
    margin: 12px 0;
  }

  .about-classes p {
    color: #718078;
    line-height: 1.8;
  }

  .about-class-list {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .about-class-list span {
    padding: 13px 22px;
    border: 1px solid #dce9de;
    border-radius: 10px;
    color: #16834a;
    font-weight: 700;
    background: #fff;
  }

  .about-cta {
    background: #16834a;
    color: white;
    padding: 65px 24px;
    text-align: center;
  }

  .about-cta h2 {
    font-size: clamp(27px, 4vw, 38px);
    margin: 0 0 15px;
  }

  .about-cta p {
    color: #e0f4e7;
    line-height: 1.8;
    margin: 0 auto 25px;
    max-width: 600px;
  }

  .about-cta a {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    background: #f59e0b;
    color: white;
    padding: 14px 25px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 700;
  }

  .teacher-section {
    background: #ffffff;
  }

  .teacher-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 20px;
    margin-top: 40px;
  }

  .teacher-card {
    background: #f7faf5;
    border-radius: 16px;
    padding: 18px 10px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0,0,0,0.05);
    transition: transform 0.3s ease;
    min-width: 0;
  }

  .teacher-card:hover {
    transform: translateY(-6px);
  }

  .teacher-card img {
    width: 125px;
    height: 125px;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
    border: 4px solid #dcfce7;
  }

  .teacher-info {
    padding: 15px 5px 5px;
  }

  .teacher-info h3 {
    color: #164b30;
    font-size: 16px;
    margin: 0 0 8px;
  }

  .teacher-info p {
    color: #718078;
    font-size: 13px;
    margin: 0;
  }

  @media(max-width: 1000px) {
    .teacher-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media(max-width: 800px) {
    .about-grid {
      grid-template-columns: 1fr;
    }

    .values-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media(max-width: 550px) {
    .about-section {
      padding: 55px 20px;
    }

    .about-image img {
      height: 270px;
    }

    .values-grid {
      grid-template-columns: 1fr;
    }

    .teacher-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }

    .teacher-card img {
      width: 110px;
      height: 110px;
    }
  }
`}</style>
     

      <main className="about-page">

        <section className="about-hero">
          <span className="about-label">Discover Our School</span>
          <h1>About Our School</h1>
          <p>
            Welcome to Nigamananda Saraswati Shishu Mandir,
            a place where little learners begin their journey
            towards knowledge, confidence and good values.
          </p>
        </section>

        <section className="about-section teacher-section">
          <div className="about-container">

            <div className="about-heading">
              <span className="about-label">Our Teaching Team</span>
              <h2>Meet Our Teachers</h2>
              <p>
                Meet the caring educators who guide and encourage
                our young learners every day.
              </p>
            </div>

            <div className="teacher-grid">

              <div className="teacher-card">
                <img src="/images/M_pic.png" alt="Ananya Sharma" />
                <div className="teacher-info">
                  <h3>Madhusudan Mahato</h3>
                  <p>Head Teacher</p>
                </div>
              </div>

              <div className="teacher-card">
                <img src="" alt="Suchitra Mahato" />
                <div className="teacher-info">
                  <h3>Suchitra Mahato</h3>
                  <p>Assistant Teacher</p>
                </div>
              </div>

              {/* <div className="teacher-card">
                <img src="" alt="Priya Roy" />
                <div className="teacher-info">
                  <h3>Priya Roy</h3>
                  <p>Primary Teacher</p>
                </div>
              </div> */}

              {/* <div className="teacher-card">
                <img src="" alt="Sneha Ghosh" />
                <div className="teacher-info">
                  <h3>Sneha Ghosh</h3>
                  <p>Assistant Teacher</p>
                </div>
              </div> */}

              {/* <div className="teacher-card">
                <img src="" alt="Amit Kumar" />
                <div className="teacher-info">
                  <h3>Amit Kumar</h3>
                  <p>Primary Teacher</p>
                </div>
              </div> */}

              {/* <div className="teacher-card">
                <img src="" alt="Moumita Sen" />
                <div className="teacher-info">
                  <h3>Moumita Sen</h3>
                  <p>Pre-Primary Teacher</p>
                </div>
              </div> */}

            </div>
          </div>
        </section>

       

        <section className="about-section about-values">
          <div className="about-container">

            <div className="about-heading">
              <span className="about-label">Our Philosophy</span>
              <h2>What We Believe In</h2>
              <p>
                We encourage every child to learn with happiness,
                kindness and confidence.
              </p>
            </div>

            <div className="values-grid">

              <div className="value-card">
                <div className="value-icon"><Heart size={27} /></div>
                <h3>Care and Affection</h3>
                <p>
                  Creating a welcoming environment where every
                  child feels valued and encouraged.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon"><BookOpen size={27} /></div>
                <h3>Quality Learning</h3>
                <p>
                  Building essential reading, writing and
                  mathematical skills.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon"><ShieldCheck size={27} /></div>
                <h3>Moral Values</h3>
                <p>
                  Encouraging honesty, respect, kindness and
                  responsibility.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon"><Palette size={27} /></div>
                <h3>Creativity</h3>
                <p>
                  Inspiring imagination through drawing,
                  storytelling and creative activities.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon"><Users size={27} /></div>
                <h3>Friendship</h3>
                <p>
                  Helping children learn cooperation,
                  communication and teamwork.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon"><Star size={27} /></div>
                <h3>Confidence</h3>
                <p>
                  Encouraging children to explore their abilities
                  and express themselves.
                </p>
              </div>

            </div>
          </div>
        </section>

        <section className="about-section about-classes">
          <div className="about-container">
            <span className="about-label">Our Learning Journey</span>
            <h2>Classes We Offer</h2>
            <p>
              A nurturing beginning for young learners,
              from Nursery through Class 4.
            </p>

            <div className="about-class-list">
              {["Nursery", "LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="about-cta">
          <h2>Give Your Child a Happy Beginning</h2>
          <p>
            Get in touch with us to learn more about our school
            and admission enquiries.
          </p>
          <Link to="/contact">
            Contact Us <ArrowRight size={18} />
          </Link>
        </section>

      </main>
    </>
  );
}

export default About;
