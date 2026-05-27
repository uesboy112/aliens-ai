import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { Menu, X } from "lucide-react";

import { auth } from "../firebase";

import { signOut } from "firebase/auth";

function Sidebar() {

  const [open, setOpen] = useState(false);

    const navigate = useNavigate();

      const handleLogout = async () => {

          await signOut(auth);

              navigate("/");
                };

                  return (
                      <>

                            {/* HAMBURGER BUTTON */}
                                  <button
                                          onClick={() => setOpen(true)}
                                                  className="fixed top-4 left-4 z-[999] p-3 bg-slate-900 rounded-xl md:hidden"
                                                        >
                                                                <Menu className="text-white" />
                                                                      </button>

                                                                            {/* DARK OVERLAY */}
                                                                                  {open && (
                                                                                          <div
                                                                                                    onClick={() => setOpen(false)}
                                                                                                              className="fixed inset-0 bg-black/50 z-[998] md:hidden"
                                                                                                                      />
                                                                                                                            )}

                                                                                                                                  {/* SIDEBAR */}
                                                                                                                                        <div
                                                                                                                                                className={`fixed top-0 left-0 h-screen w-64 bg-slate-900 text-white p-6 z-[999] transition-transform duration-300
                                                                                                                                                        ${open ? "translate-x-0" : "-translate-x-full"}
                                                                                                                                                                md:translate-x-0`}
                                                                                                                                                                      >

                                                                                                                                                                              {/* HEADER */}
                                                                                                                                                                                      <div className="flex items-center justify-between mb-10">

                                                                                                                                                                                                <Link
                                                                                                                                                                                                            to="/dashboard"
                                                                                                                                                                                                                        className="text-2xl font-bold text-blue-400"
                                                                                                                                                                                                                                    onClick={() => setOpen(false)}
                                                                                                                                                                                                                                              >
                                                                                                                                                                                                                                                          Aliens AI
                                                                                                                                                                                                                                                                    </Link>

                                                                                                                                                                                                                                                                              {/* CLOSE BUTTON */}
                                                                                                                                                                                                                                                                                        <button
                                                                                                                                                                                                                                                                                                    onClick={() => setOpen(false)}
                                                                                                                                                                                                                                                                                                                className="md:hidden"
                                                                                                                                                                                                                                                                                                                          >
                                                                                                                                                                                                                                                                                                                                      <X />
                                                                                                                                                                                                                                                                                                                                                </button>

                                                                                                                                                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                                                                                                                                                {/* NAV */}
                                                                                                                                                                                                                                                                                                                                                                        <nav className="flex flex-col gap-6">

                                                                                                                                                                                                                                                                                                                                                                                  <Link onClick={() => setOpen(false)} to="/dashboard">Dashboard</Link>
                                                                                                                                                                                                                                                                                                                                                                                  <Link to="/watchlist" className="hover:text-blue-400">
                                                                                                                                                                                                                                                                                                                                                                                    Watchlist
                                                                                                                                                                                                                                                                                                                                                                                    </Link>
                                                                                                                                                                                                                                                                                                                                                                                    <Link to="/notifications" className="hover:text-blue-400">
                                                                                                                                                                                                                                                                                                                                                                                      Notifications
                                                                                                                                                                                                                                                                                                                                                                                      </Link>
                                                                                                                                                                                                                                                                                                                                                                                            <Link onClick={() => setOpen(false)} to="/chatbot">AI Chatbot</Link>
                                                                                                                                                                                                                                                                                                                                                                                                      <Link onClick={() => setOpen(false)} to="/profile">Profile</Link>
                                                                                                                                                                                                                                                                                                                                                                                                                <Link onClick={() => setOpen(false)} to="/settings">Settings</Link>
                                                                                                                                                                                                                                                                                                                                                                                                                          <Link onClick={() => setOpen(false)} to="/crypto">Crypto</Link>

                                                                                                                                                                                                                                                                                                                                                                                                                                    <button
                                                                                                                                                                                                                                                                                                                                                                                                                                                onClick={handleLogout}
                                                                                                                                                                                                                                                                                                                                                                                                                                                            className="text-left text-red-400 mt-10"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                      >
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  Logout
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            </button>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </nav>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              </>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                export default Sidebar;