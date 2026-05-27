import { useState } from "react";

import Sidebar from "../components/Sidebar";

import { auth } from "../firebase";

import { signOut } from "firebase/auth";

import { useNavigate } from "react-router-dom";

function Settings() {

  const navigate = useNavigate();

    const user = auth.currentUser;

      const [message, setMessage] = useState("");

        const handleLogout = async () => {

            try {

                  await signOut(auth);

                        navigate("/");

                            } catch (error) {

                                  setMessage(error.message);
                                      }
                                        };

                                          return (
                                              <div className="flex bg-slate-950 min-h-screen text-white">

                                                    <Sidebar />

                                                          <main className="w-full md:ml-64 p-6 md:p-10">

                                                                  <h1 className="mb-10 text-4xl font-bold text-blue-400">
                                                                            Settings
                                                                                    </h1>

                                                                                            <div className="max-w-xl rounded-3xl bg-slate-900 p-8">

                                                                                                      <h2 className="mb-6 text-2xl font-bold">
                                                                                                                  Account Settings
                                                                                                                            </h2>

                                                                                                                                      <div className="mb-6">

                                                                                                                                                  <p className="mb-2 text-slate-400">
                                                                                                                                                                Logged in as:
                                                                                                                                                                            </p>

                                                                                                                                                                                        <p>
                                                                                                                                                                                                      {user?.email || "No user"}
                                                                                                                                                                                                                  </p>

                                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                                      <button
                                                                                                                                                                                                                                                  onClick={handleLogout}
                                                                                                                                                                                                                                                              className="rounded-xl bg-red-600 px-6 py-3 hover:bg-red-700"
                                                                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                                                                    Logout
                                                                                                                                                                                                                                                                                              </button>

                                                                                                                                                                                                                                                                                                        {message && (

                                                                                                                                                                                                                                                                                                                    <p className="mt-4 text-red-400">
                                                                                                                                                                                                                                                                                                                                  {message}
                                                                                                                                                                                                                                                                                                                                              </p>

                                                                                                                                                                                                                                                                                                                                                        )}

                                                                                                                                                                                                                                                                                                                                                                </div>

                                                                                                                                                                                                                                                                                                                                                                      </main>

                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                                                                            export default Settings;