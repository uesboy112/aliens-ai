import { Link } from "react-router-dom";

import { FaEllipsisV } from "react-icons/fa";

function Navbar() {
  return (
      <div className="navbar">
            <h2>Aliens AI</h2>

                  <div className="menu">
                          <FaEllipsisV />

                                  <div className="dropdown">
                                            <Link to="/dashboard">
                                                        Dashboard
                                                                  </Link>

                                                                            <Link to="/profile">
                                                                                        Profile
                                                                                                  </Link>

                                                                                                            <Link to="/settings">
                                                                                                                        Settings
                                                                                                                                  </Link>

                                                                                                                                            <Link to="/chatbot">
                                                                                                                                                        AI Chatbot
                                                                                                                                                                  </Link>
                                                                                                                                                                          </div>
                                                                                                                                                                                </div>
                                                                                                                                                                                    </div>
                                                                                                                                                                                      );
                                                                                                                                                                                      }

                                                                                                                                                                                      export default Navbar;