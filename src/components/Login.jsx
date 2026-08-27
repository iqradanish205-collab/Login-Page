import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="container">

      <div className="left">

        <h1>facebook</h1>

        <p>
          Facebook helps you connect and share with the people in your life.
        </p>

      </div>

      <div className="right">

        <div className="card">

          <input type="email" placeholder="Email address or phone number" />

          <input type="password" placeholder="Password" />

          <button className="login-btn">
            Log In
          </button>

          <a href="#">Forgotten password?</a>

          <hr />

          <Link to="/signup">
            <button className="create-btn">
              Create New Account
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;