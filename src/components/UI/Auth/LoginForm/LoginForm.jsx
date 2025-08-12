import { useRouter } from "next/navigation"; // Import useRouter
import { loginApiCall } from "@/app/api/auth/auth";
import InputField from "@/components/generic/form/InputField";
import { useState } from "react";
import "./login.css";

const LoginForm = () => {
  const [email, setEmail] = useState("abdulhannanhanif888@gmail.com");
  const [password, setPassword] = useState("rapid@0089");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // Initialize useRouter

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true); // Start loader
    try {
      const response = await loginApiCall({ email, password });
      setLoading(false); // Stop loader
      if (response.errors) {
        setErrors(response.errors);
      } else {
        if (response?.data?.token) {
          localStorage.setItem("authToken", response?.data?.token);
          router.push("/dashboard"); // Redirect to /tracking
        }
      }
    } catch (error) {
      setLoading(false); // Stop loader in case of error
      alert("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div>
      <div className="card login-form-card shadow mb-4 border-0">
        <h2 className="mb-4 mt-5">Sign in</h2>
        <p>New User? Create an account</p>
        <form onSubmit={handleSubmit}>
          <InputField
            label="Email"
            type="text"
            value={email}
            setValue={setEmail}
          />
          {errors.email && (
            <div className="text-danger mt-1">{errors.email[0]}</div>
          )}

          <InputField
            label="Password"
            type="password"
            value={password}
            setValue={setPassword}
          />
          {errors.password && (
            <div className="text-danger mt-1">{errors.password[0]}</div>
          )}

          <div className="row mt-3">
            <div className="col">
              <a href="#" className="text-decoration-none">
                Can&apos;t sign in?
              </a>
            </div>
            <div className="col">
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading} // Disable button while loading
              >
                {loading ? (
                  <span>
                    <i
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></i>{" "}
                    Signing In...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </div>
          </div>
        </form>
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
};

export default LoginForm;
