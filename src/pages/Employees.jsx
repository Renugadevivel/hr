import { Users } from "lucide-react";

function Employees() {
  const employees = [
    ["Arun Kumar", "HR", "Active"],
    ["Priya", "IT", "Active"],
    ["Rahul", "Finance", "Active"],
    ["Divya", "Marketing", "On Leave"]
  ];

  return (
    <section className="section">
      <h1><Users /> Employee Management</h1>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp, i) => (
              <tr key={i}>
                <td>{emp[0]}</td>
                <td>{emp[1]}</td>
                <td>{emp[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Employees;