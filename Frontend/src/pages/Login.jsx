import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

const URL = "http://localhost:5000/api/auth/login";
export const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate(); 

  const {storeTokenInLS}=useAuth();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };


  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log("Sending Login Data:", loginData);

  //   try {
  //     const response = await fetch(URL, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(loginData), 
  //     });

  //     const data = await response.json();
  //     console.log("Login Response:", data);

  //     if (response.ok) {
  //       alert("Login Successful ✅");
  //       const res_data=await response.json()
  //       storeTokenInLS(res_data.token);
  //       setLoginData({ email: "", password: "" }); // form reset
  //       // localStorage.setItem("token", data.token); // token save
  //       navigate("/"); // home page
  //     } else {
  //       alert(data.message || "Invalid credentials ❌");
  //     }
  //   } catch (error) {
  //     console.error("Login Error:", error);
  //     alert("Something went wrong, please try again!");
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Sending Login Data:", loginData);

  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });

    const data = await response.json(); // ✅ सिर्फ एक बार parse करो
    console.log("Login Response:", data);

    if (response.ok && data.token) { // check if token exists
      alert("Login Successful ✅");
      storeTokenInLS(data.token); // store token in context + localStorage
      setLoginData({ email: "", password: "" });
      navigate("/"); // home page
    } else {
      alert(data.message || "Invalid credentials ❌");
    }
  } catch (error) {
    console.error("Login Error:", error);
    alert("Something went wrong, please try again!");
  }
};


  return (
    <section>
      <main>
        <div className="section-login">
          <div className="container grid grid-two-cols">
            <div className="login-image">
              <img
                src="images/login.png"
                alt="login illustration"
                width="500"
                height="400"
              />
            </div>

            {/* Login Form */}
            <div className="login-form">
              <h1 className="main-heading mb-3">Login</h1>
              <form onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={handleInput}
                    required
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleInput}
                    required
                    autoComplete="off"
                  />
                </div>

                <br />
                <button type="submit" className="btn btn-submit">
                  Login Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
};
