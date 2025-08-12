import { useState } from "react";

export default function ResetPassword() {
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
        <h2 className="mb-4 mt-5">Reset Password</h2>
        <p>Please create a new password that you don’t use on any other site.</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              New Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="New Password"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              New Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Confirm Password"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </form>
        <div className="row mt-3">
          <div className="col">
            <button type="submit" className="btn btn-primary w-100" style={{minWidth:"100%", minHeight:"50px"}}>
             Reset Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
