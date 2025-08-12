import { useState } from "react";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log({ email, password });
  };

  return (
    <div>
      <div
        className="card shadow mb-4 border-0"
        style={{
          minWidth: "657px",
          marginTop: "30px",
          marginLeft: "30px",
          padding: "100px !important",
        }}
      >
        <h2 className="mb-4 mt-5">Sign Up</h2>
        <p>New User ? Create an account</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              CNIC
            </label>
            <div className="input-group">
              <input
                type="text"
                id="cnic"
                className="form-control"
                placeholder="CNIC"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              City
            </label>
            <div className="input-group">
              <input
                type="text"
                id="city"
                className="form-control"
                placeholder="City"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Country
            </label>
            <div className="input-group">
              <input
                type="text"
                id="city"
                className="form-control"
                placeholder="Country"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="input-group">
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span className="input-group-text">
                <i className="bi bi-eye"></i>
              </span>
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Confirm Password
            </label>
            <div className="input-group">
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span className="input-group-text">
                <i className="bi bi-eye"></i>
              </span>
            </div>
          </div>
        </form>
        <div className="row mt-3">
          <div className="col">
            <button type="submit" className="btn btn-primary w-100" style={{minWidth:"100%", minHeight:"50px"}}>
              Sign Up
            </button>
          </div>
        </div>
        <div className="text-center my-3">or</div>
        <div className="d-flex justify-content-center gap-2">
          <button className="btn btn-outline-secondary w-100">
            <i className="bi bi-google"></i> Google
          </button>
          <button className="btn btn-outline-secondary w-100">
            <i className="bi bi-facebook"></i> Facebook
          </button>
        </div>
        <div className="text-center mt-4 mb-5">
          <small>
            Protected by reCAPTCHA and subject to the RapidEx
            <a href="#" className="text-decoration-none">
              {" "}
              Privacy Policy
            </a>{" "}
            and
            <a href="#" className="text-decoration-none">
              {" "}
              Terms of Service
            </a>
            .
          </small>
        </div>
      </div>
    </div>
  );
}
