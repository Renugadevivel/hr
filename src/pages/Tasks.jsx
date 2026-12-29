import { ClipboardList } from "lucide-react";

function Tasks() {
  const tasks = [
    ["Employee Registration", "Completed"],
    ["Salary Management", "Pending"],
    ["Monthly Report", "In Progress"],
    ["Employee Training", "Completed"]
  ];

  return (
    <section className="section">
      <h1><ClipboardList /> Task Management</h1>

      <div className="task-grid">
        {tasks.map((task, i) => (
          <div className="service-card" key={i} data-aos="fade-up">
            <h3>{task[0]}</h3>
            <span className="task-status">{task[1]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tasks;