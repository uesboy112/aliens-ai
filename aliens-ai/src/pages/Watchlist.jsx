import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";

import { auth, db } from "../firebase";

import {
  doc,
    getDoc,
      setDoc,
      } from "firebase/firestore";

      function Watchlist() {

        const [coin, setCoin] = useState("");

          const [list, setList] = useState([]);

            const [message, setMessage] = useState("");

              useEffect(() => {

                  loadWatchlist();

                    }, []);

                      const loadWatchlist = async () => {

                          const user = auth.currentUser;

                              if (!user) return;

                                  const docRef = doc(db, "watchlists", user.uid);

                                      const docSnap = await getDoc(docRef);

                                          if (docSnap.exists()) {

                                                setList(docSnap.data().coins || []);
                                                    }
                                                      };

                                                        const addCoin = async () => {

                                                            if (!coin.trim()) return;

                                                                const user = auth.currentUser;

                                                                    if (!user) return;

                                                                        const newList = [...list, coin.toUpperCase()];

                                                                            setList(newList);

                                                                                await setDoc(doc(db, "watchlists", user.uid), {
                                                                                      coins: newList,
                                                                                          });

                                                                                              setCoin("");

                                                                                                  setMessage("Coin added 🚀");
                                                                                                    };

                                                                                                      const removeCoin = async (symbol) => {

                                                                                                          const user = auth.currentUser;

                                                                                                              if (!user) return;

                                                                                                                  const newList = list.filter((c) => c !== symbol);

                                                                                                                      setList(newList);

                                                                                                                          await setDoc(doc(db, "watchlists", user.uid), {
                                                                                                                                coins: newList,
                                                                                                                                    });

                                                                                                                                        setMessage("Removed ❌");
                                                                                                                                          };

                                                                                                                                            return (
                                                                                                                                                <div className="flex bg-slate-950 min-h-screen text-white">

                                                                                                                                                      <Sidebar />

                                                                                                                                                            <main className="w-full md:ml-64 p-6 md:p-10">

                                                                                                                                                                    <h1 className="text-4xl font-bold text-blue-400 mb-10">
                                                                                                                                                                              Watchlist
                                                                                                                                                                                      </h1>

                                                                                                                                                                                              <div className="flex gap-4 mb-8">

                                                                                                                                                                                                        <input
                                                                                                                                                                                                                    value={coin}
                                                                                                                                                                                                                                onChange={(e) => setCoin(e.target.value)}
                                                                                                                                                                                                                                            placeholder="Enter coin (BTC, ETH...)"
                                                                                                                                                                                                                                                        className="bg-slate-800 p-4 rounded-xl w-full outline-none"
                                                                                                                                                                                                                                                                  />

                                                                                                                                                                                                                                                                            <button
                                                                                                                                                                                                                                                                                        onClick={addCoin}
                                                                                                                                                                                                                                                                                                    className="bg-blue-600 px-6 rounded-xl"
                                                                                                                                                                                                                                                                                                              >
                                                                                                                                                                                                                                                                                                                          Add
                                                                                                                                                                                                                                                                                                                                    </button>

                                                                                                                                                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                                                                                                                                                    {message && (
                                                                                                                                                                                                                                                                                                                                                              <p className="text-green-400 mb-6">
                                                                                                                                                                                                                                                                                                                                                                          {message}
                                                                                                                                                                                                                                                                                                                                                                                    </p>
                                                                                                                                                                                                                                                                                                                                                                                            )}

                                                                                                                                                                                                                                                                                                                                                                                                    <div className="grid md:grid-cols-3 gap-4">

                                                                                                                                                                                                                                                                                                                                                                                                              {list.map((item, index) => (

                                                                                                                                                                                                                                                                                                                                                                                                                          <div
                                                                                                                                                                                                                                                                                                                                                                                                                                        key={index}
                                                                                                                                                                                                                                                                                                                                                                                                                                                      className="bg-slate-900 p-6 rounded-2xl flex justify-between items-center"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                  >

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <span className="font-bold text-lg">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                {item}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              </span>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            <button
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            onClick={() => removeCoin(item)}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            className="text-red-400"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          >
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          Remove
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        </button>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ))}

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            </main>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  export default Watchlist;