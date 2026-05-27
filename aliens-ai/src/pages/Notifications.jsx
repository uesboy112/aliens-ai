import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import { auth, db } from "../firebase";

import {
  doc,
    getDoc,
      setDoc,
      } from "firebase/firestore";

      function Notifications() {

        const [notifications, setNotifications] = useState([]);

          const [message, setMessage] = useState("");

            useEffect(() => {

                loadNotifications();

                  }, []);

                    const loadNotifications = async () => {

                        const user = auth.currentUser;

                            if (!user) return;

                                const docRef = doc(db, "notifications", user.uid);

                                    const docSnap = await getDoc(docRef);

                                        if (docSnap.exists()) {

                                              setNotifications(docSnap.data().items || []);
                                                  }
                                                    };

                                                      const addTestNotification = async () => {

                                                          const user = auth.currentUser;

                                                              if (!user) return;

                                                                  const newNotification = {
                                                                        text: "BTC moved +3.2% 📈",
                                                                              type: "market",
                                                                                    time: Date.now(),
                                                                                        };

                                                                                            const updated = [newNotification, ...notifications];

                                                                                                setNotifications(updated);

                                                                                                    await setDoc(doc(db, "notifications", user.uid), {
                                                                                                          items: updated,
                                                                                                              });

                                                                                                                  setMessage("Notification added 🚀");
                                                                                                                    };

                                                                                                                      const clearNotifications = async () => {

                                                                                                                          const user = auth.currentUser;

                                                                                                                              if (!user) return;

                                                                                                                                  setNotifications([]);

                                                                                                                                      await setDoc(doc(db, "notifications", user.uid), {
                                                                                                                                            items: [],
                                                                                                                                                });

                                                                                                                                                    setMessage("Cleared ❌");
                                                                                                                                                      };

                                                                                                                                                        return (
                                                                                                                                                            <div className="flex bg-slate-950 min-h-screen text-white">

                                                                                                                                                                  <Sidebar />

                                                                                                                                                                        <main className="w-full md:ml-64 p-6 md:p-10">

                                                                                                                                                                                <h1 className="text-4xl font-bold text-blue-400 mb-10">
                                                                                                                                                                                          Notifications
                                                                                                                                                                                                  </h1>

                                                                                                                                                                                                          <div className="flex gap-4 mb-6">

                                                                                                                                                                                                                    <button
                                                                                                                                                                                                                                onClick={addTestNotification}
                                                                                                                                                                                                                                            className="bg-blue-600 px-6 py-3 rounded-xl"
                                                                                                                                                                                                                                                      >
                                                                                                                                                                                                                                                                  Add Test Alert
                                                                                                                                                                                                                                                                            </button>

                                                                                                                                                                                                                                                                                      <button
                                                                                                                                                                                                                                                                                                  onClick={clearNotifications}
                                                                                                                                                                                                                                                                                                              className="bg-red-600 px-6 py-3 rounded-xl"
                                                                                                                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                                                                                                                    Clear
                                                                                                                                                                                                                                                                                                                                              </button>

                                                                                                                                                                                                                                                                                                                                                      </div>

                                                                                                                                                                                                                                                                                                                                                              {message && (
                                                                                                                                                                                                                                                                                                                                                                        <p className="text-green-400 mb-6">
                                                                                                                                                                                                                                                                                                                                                                                    {message}
                                                                                                                                                                                                                                                                                                                                                                                              </p>
                                                                                                                                                                                                                                                                                                                                                                                                      )}

                                                                                                                                                                                                                                                                                                                                                                                                              <div className="space-y-4">

                                                                                                                                                                                                                                                                                                                                                                                                                        {notifications.length === 0 && (
                                                                                                                                                                                                                                                                                                                                                                                                                                    <p className="text-slate-400">
                                                                                                                                                                                                                                                                                                                                                                                                                                                  No notifications yet
                                                                                                                                                                                                                                                                                                                                                                                                                                                              </p>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        )}

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  {notifications.map((item, index) => (

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              <div
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            key={index}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          className="bg-slate-900 p-5 rounded-2xl"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      >

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    <p className="text-white">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    {item.text}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  </p>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <p className="text-slate-400 text-sm">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                {new Date(item.time).toLocaleString()}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              </p>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    ))}

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  </main>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        export default Notifications;