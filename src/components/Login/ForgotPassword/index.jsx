import { useState } from "react";

export default function ForgotPassword() {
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
        <h2 className="mb-4 mt-5">Forgot Password</h2>
        <p>No worriest! Just enter your email and we&apos;ll send you a reset password link.</p>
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
        </form>
        <div className="row mt-3">
          <div className="col">
            <button type="submit" className="btn btn-primary w-100" style={{minWidth:"100%", minHeight:"50px"}}>
             Send Recovery Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
