import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Chatbot from "./pages/Chatbot";

function App() {
  return (
      <Routes>
            <Route path="/" element={<Login />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/profile" element={<Profile />} />
                              <Route path="/settings" element={<Settings />} />
                                    <Route path="/chatbot" element={<Chatbot />} />
                                        </Routes>
                                          );
                                          }

                                          export default App;