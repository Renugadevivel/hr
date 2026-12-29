import {
  Users, ClipboardCheck, CalendarDays, TrendingUp
} from "lucide-react";

function Dashboard() {
  const cards = [
    { title: "Total Employees", count: "150", icon: <Users /> },
    { title: "Tasks Completed", count: "85", icon: <ClipboardCheck /> },
    { title: "Leave Requests", count: "12", icon: <CalendarDays /> },
    { title: "Performance", count: "95%", icon: <TrendingUp /> }
  ];

  return (
    <section className="section dashboard">
      <h1 data-aos="fade-down">HR Dashboard</h1>
      <p>Welcome to your HR management system.</p>

      <div className="service-grid">
        {cards.map((card, index) => (
          <div className="service-card" data-aos="zoom-in" key={index}>
            {card.icon}
            <h3>{card.title}</h3>
            <h2>{card.count}</h2>
          </div>
        ))}
      </div>

      <div className="dashboard-banner" data-aos="fade-up">
        <h2>Manage Your Organization</h2>
        <p>All your HR activities in one dashboard.</p>
      </div>
    </section>
  );
}

export default Dashboard;