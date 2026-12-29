import { Link } from "react-router-dom";
import {
  Users, ClipboardList, CalendarCheck, ShieldCheck
} from "lucide-react";
import Carousel from "../Components/Carousel";

function Home() {
  return (
    <>
      <Carousel />

      <div className="moving-text">
        Welcome to HR Portal ★ Manage Employees ★ Manage Tasks
        ★ Build Your Future With Us ★
      </div>

      <section className="section">
        <h2 data-aos="fade-up">Our HR Services</h2>
        <p className="subtitle">
          Everything you need to manage your workplace.
        </p>

        <div className="service-grid">
          <div className="service-card" data-aos="fade-up">
            <Users size={40} />
            <h3>Employee Management</h3>
            <p>Manage employee profiles and information.</p>
          </div>

          <div className="service-card" data-aos="fade-up" data-aos-delay="100">
            <ClipboardList size={40} />
            <h3>Task Management</h3>
            <p>Assign and track employee tasks.</p>
          </div>

          <div className="service-card" data-aos="fade-up" data-aos-delay="200">
            <CalendarCheck size={40} />
            <h3>Leave Management</h3>
            <p>Manage employee leave requests.</p>
          </div>

          <div className="service-card" data-aos="fade-up" data-aos-delay="300">
            <ShieldCheck size={40} />
            <h3>HR Support</h3>
            <p>Get support for your workplace.</p>
          </div>
        </div>
      </section>

      <section className="about-section" data-aos="zoom-in">
        <div>
          <h2>Better Workplace Management</h2>
          <p>
            Our HR Portal helps organizations manage employees,
            tasks, attendance and leave requests in one place.
          </p>
          <Link to="/register" className="main-btn">Get Started</Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
          alt="Modern office"
        />
      </section>
    </>
  );
}

export default Home;