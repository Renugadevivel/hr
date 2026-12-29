import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    password: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    localStorage.setItem("hrUser", JSON.stringify(form));

    alert("Registration successful!");
    navigate("/login");
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <UserPlus size={45} />

        <h2>Create Account</h2>
        <p>Register for HR Portal</p>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          onChange={handleChange}
          required
        />

        <select
          name="department"
          onChange={handleChange}
          required
          defaultValue=""
        >
          <option value="" disabled>Select Department</option>
          <option>HR</option>
          <option>IT</option>
          <option>Finance</option>
          <option>Marketing</option>
          <option>Production</option>
        </select>

        <input
          name="password"
          type="password"
          placeholder="Create Password"
          onChange={handleChange}
          required
        />

        <button className="main-btn">Sign Up</button>

        <p>
          Already registered?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;