import { Routes, Route } from "react-router-dom";

import { useEffect, useState } from "react";

import { onAuthStateChanged } from "firebase/auth";

import Notifications from "./pages/Notifications";

import Watchlist from "./pages/Watchlist";

import { auth } from "./firebase";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Chatbot from "./pages/Chatbot";
import Crypto from "./pages/Crypto";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const [loading, setLoading] = useState(true);

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, () => {
              setLoading(false);
                  });

                      return () => unsubscribe();

                        }, []);

                          if (loading) {
                              return (
                                    <div className="bg-slate-950 text-white min-h-screen flex items-center justify-center text-3xl">
                                            Loading...
                                                  </div>
                                                      );
                                                        }

                                                          return (
                                                              <Routes>

                                                                <Route
                                                                  path="/crypto"
                                                                    element={
                                                                        <ProtectedRoute>
                                                                              <Crypto />
                                                                                  </ProtectedRoute>
                                                                                    }
                                                                                    />

                                                                    <Route path="/" element={<Login />} />

                                                                    <Route
                                                                      path="/watchlist"
                                                                        element={<Watchlist />}
                                                                        />
                                                                        <Route path="/notifications" element={<Notifications />} />

                                                                          <Route
                                                                                  path="/dashboard"
                                                                                          element={
                                                                                                    <ProtectedRoute>
                                                                                                                <Dashboard />
                                                                                                                          </ProtectedRoute>
                                                                                                                                  }
                                                                                                                                        />

                                                                                                                                              <Route
                                                                                                                                                      path="/profile"
                                                                                                                                                              element={
                                                                                                                                                                        <ProtectedRoute>
                                                                                                                                                                                    <Profile />
                                                                                                                                                                                              </ProtectedRoute>
                                                                                                                                                                                                      }
                                                                                                                                                                                                            />

                                                                                                                                                                                                                  <Route
                                                                                                                                                                                                                          path="/settings"
                                                                                                                                                                                                                                  element={
                                                                                                                                                                                                                                            <ProtectedRoute>
                                                                                                                                                                                                                                                        <Settings />
                                                                                                                                                                                                                                                                  </ProtectedRoute>
                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                />

                                                                                                                                                                                                                                                                                      <Route
                                                                                                                                                                                                                                                                                              path="/chatbot"
                                                                                                                                                                                                                                                                                                      element={
                                                                                                                                                                                                                                                                                                                <ProtectedRoute>
                                                                                                                                                                                                                                                                                                                            <Chatbot />
                                                                                                                                                                                                                                                                                                                                      </ProtectedRoute>
                                                                                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                                                                                                    />

                                                                                                                                                                                                                                                                                                                                                        </Routes>
                                                                                                                                                                                                                                                                                                                                                          );
                                                                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                                                                          export default App;