import { useState } from "react";

import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const loginUser = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    alert("Login Success");

    console.log(res.data);
  };

  return (
    <div>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />

      <button onClick={loginUser}>
        Login
      </button>
    </div>
  );
}

export default Login;