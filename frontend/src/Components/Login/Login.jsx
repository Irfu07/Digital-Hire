import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import axios from "axios";
import "./Both.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [passShow, setPassShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    // Frontend validations
    if (email.trim() === "") {
      return toast.error("Email is required!", {
        position: "top-center",
      });
    }

    if (!email.includes("@")) {
      return toast.warning("Email must include @", {
        position: "top-center",
      });
    }

    if (password.trim() === "") {
      return toast.error("Password is required!", {
        position: "top-center",
      });
    }

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters!", {
        position: "top-center",
      });
    }

    try {
      setLoading(true);

      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };

      const { data } = await axios.post(
        "https://rich-puce-peacock-kilt.cyclic.app/api/users/login",
        { email, password },
        config
      );

      console.log(data);

      localStorage.setItem("userInfo", JSON.stringify(data));

      toast.success("Login Successful!", {
        position: "top-center",
      });

      navigate("/mainhome");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong";

      setError(errorMessage);

      toast.error(errorMessage, {
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login_section">
      <div style={{ display: "flex" }}>
        <Box className="left_section">
          <div style={{ marginLeft: "10px" }}>
            <h2>New to Naukri?</h2>

            <p>
              <DoneIcon style={{ color: "#4a90e2" }} /> One click apply using
              naukri profile.
            </p>
            <p>
              <DoneIcon style={{ color: "#4a90e2" }} /> Get job recommendations.
            </p>
            <p>
              <DoneIcon style={{ color: "#4a90e2" }} /> Showcase profile to top
              companies.
            </p>
            <p>
              <DoneIcon style={{ color: "#4a90e2" }} /> Track application status.
            </p>
          </div>

          <Link to="/signup" style={{ textDecoration: "none" }}>
            <button type="button">Register For Free</button>
          </Link>

          <img
            src="https://static.naukimg.com/s/5/105/i/register.png"
            style={{ width: "40%", marginLeft: "45%" }}
            alt=""
          />
        </Box>

        <div className="form_data">
          <div className="form_heading">
            <p>Welcome Back, Log In</p>
          </div>

          <form onSubmit={submitHandler}>
            <div className="form_input">
              <label>Email/username</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            <div className="form_input">
              <label>Password</label>
              <div className="two">
                <input
                  type={passShow ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />

                <div
                  className="showpass"
                  onClick={() => setPassShow(!passShow)}
                >
                  {passShow ? "Hide" : "Show"}
                </div>
              </div>
            </div>

            <button className="btn" type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <button className="btn1" type="button">
              Login With OTP
            </button>

            <hr style={{ marginTop: "20px" }} />

            <button className="btn2" type="button">
              <img
                style={{ width: "5%" }}
                src="https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-google-icon-logo-png-transparent-svg-vector-bie-supply-14.png"
                alt=""
              />
              Login With Google
            </button>
          </form>

          <ToastContainer />
        </div>
      </div>
    </section>
  );
};

export default Login;