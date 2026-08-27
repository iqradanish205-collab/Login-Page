import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="signup-container">

      <div className="signup-card">

        <h2>Create a new account</h2>

        <p>It's quick and easy.</p>

        <input type="text" placeholder="First Name" />

        <input type="text" placeholder="Surname" />

        <input type="email" placeholder="Mobile number or email" />

        <input type="password" placeholder="New Password" />

        <button className="signup-btn">
          Sign Up
        </button>

        <Link to="/">
          Already have an account?
        </Link>

      </div>

    </div>
  );
}

export default Signup;