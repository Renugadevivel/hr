import { Mail, Phone, MapPin } from "lucide-react";

function Contact() {
  return (
    <section className="section">
      <h1>Contact HR Department</h1>

      <div className="contact-grid">
        <div className="service-card">
          <Mail />
          <h3>Email</h3>
          <p>hr@example.com</p>
        </div>

        <div className="service-card">
          <Phone />
          <h3>Phone</h3>
          <p>+91 7810074430</p>
        </div>

        <div className="service-card">
          <MapPin />
          <h3>Office</h3>
          <p>India</p>
        </div>
      </div>

      </section>
  );
}

export default Contact;