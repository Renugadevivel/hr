import { CalendarDays } from "lucide-react";

function Leave() {
  return (
    <section className="section">
      <h1><CalendarDays /> Leave Management</h1>

      <div className="auth-card leave-card">
        <h2>Apply for Leave</h2>

        <form onSubmit={e => {
          e.preventDefault();
          alert("Leave request submitted!");
        }}>
          <input placeholder="Employee Name" required />

          <select required defaultValue="">
            <option value="" disabled>Leave Type</option>
            <option>Casual Leave</option>
            <option>Sick Leave</option>
            <option>Annual Leave</option>
          </select>

          <label>From Date</label>
          <input type="date" required />

          <label>To Date</label>
          <input type="date" required />

          <textarea placeholder="Reason for leave" required />

          <button className="main-btn">Submit Request</button>
        </form>
      </div>
    </section>
  );
}

export default Leave;