import { useState } from "react";

import {
  signInWithPopup,
    GoogleAuthProvider,
      createUserWithEmailAndPassword,
        signInWithEmailAndPassword,
          sendPasswordResetEmail,
          } from "firebase/auth";

          import { auth } from "../firebase";

          import { useNavigate } from "react-router-dom";

          function Login() {
            const navigate = useNavigate();

              const provider = new GoogleAuthProvider();

                const [email, setEmail] = useState("");

                  const [password, setPassword] = useState("");

                    const signup = async () => {
                        try {
                              await createUserWithEmailAndPassword(auth, email, password);

                                    alert("Account Created");

                                          navigate("/dashboard");
                                              } catch (error) {
                                                    alert(error.message);
                                                        }
                                                          };

                                                            const login = async () => {
                                                                try {
                                                                      await signInWithEmailAndPassword(auth, email, password);

                                                                            alert("Login Successful");

                                                                                  navigate("/dashboard");
                                                                                      } catch (error) {
                                                                                            alert(error.message);
                                                                                                }
                                                                                                  };

                                                                                                    const googleLogin = async () => {
                                                                                                        try {
                                                                                                              await signInWithPopup(auth, provider);

                                                                                                                    navigate("/dashboard");
                                                                                                                        } catch (error) {
                                                                                                                              alert(error.message);
                                                                                                                                  }
                                                                                                                                    };

                                                                                                                                      const forgotPassword = async () => {
                                                                                                                                          if (!email) {
                                                                                                                                                alert("Enter your email first");
                                                                                                                                                      return;
                                                                                                                                                          }

                                                                                                                                                              try {
                                                                                                                                                                    await sendPasswordResetEmail(auth, email);

                                                                                                                                                                          alert("Password reset email sent");
                                                                                                                                                                              } catch (error) {
                                                                                                                                                                                    alert(error.message);
                                                                                                                                                                                        }
                                                                                                                                                                                          };

                                                                                                                                                                                            return (
                                                                                                                                                                                                <div className="login-container">
                                                                                                                                                                                                      <h1>Aliens AI</h1>

                                                                                                                                                                                                            <input
                                                                                                                                                                                                                    type="email"
                                                                                                                                                                                                                            placeholder="Enter Email"
                                                                                                                                                                                                                                    onChange={(e) => setEmail(e.target.value)}
                                                                                                                                                                                                                                          />

                                                                                                                                                                                                                                                <input
                                                                                                                                                                                                                                                        type="password"
                                                                                                                                                                                                                                                                placeholder="Enter Password"
                                                                                                                                                                                                                                                                        onChange={(e) => setPassword(e.target.value)}
                                                                                                                                                                                                                                                                              />

                                                                                                                                                                                                                                                                                    <button onClick={signup}>
                                                                                                                                                                                                                                                                                            Create Account
                                                                                                                                                                                                                                                                                                  </button>

                                                                                                                                                                                                                                                                                                        <button onClick={login}>
                                                                                                                                                                                                                                                                                                                Login
                                                                                                                                                                                                                                                                                                                      </button>

                                                                                                                                                                                                                                                                                                                            <button onClick={googleLogin}>
                                                                                                                                                                                                                                                                                                                                    Continue With Google
                                                                                                                                                                                                                                                                                                                                          </button>

                                                                                                                                                                                                                                                                                                                                                <button onClick={forgotPassword}>
                                                                                                                                                                                                                                                                                                                                                        Forgot Password
                                                                                                                                                                                                                                                                                                                                                              </button>
                                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                                                    export default Login;