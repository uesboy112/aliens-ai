import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

function Dashboard() {
  const [coins, setCoins] = useState([]);

    useEffect(() => {
        fetch(
              "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
                  )
                        .then((res) => res.json())
                              .then((data) => {
                                      setCoins(data.slice(0, 10));
                                            });
                                              }, []);

                                                return (
                                                    <div>
                                                          <Navbar />

                                                                <h1>Crypto Dashboard</h1>

                                                                      {coins.map((coin) => (
                                                                              <div
                                                                                        key={coin.id}
                                                                                                  className="coin-card"
                                                                                                          >
                                                                                                                    <img
                                                                                                                                src={coin.image}
                                                                                                                                            width="40"
                                                                                                                                                      />

                                                                                                                                                                <h3>{coin.name}</h3>

                                                                                                                                                                          <p>${coin.current_price}</p>
                                                                                                                                                                                  </div>
                                                                                                                                                                                        ))}
                                                                                                                                                                                            </div>
                                                                                                                                                                                              );
                                                                                                                                                                                              }

                                                                                                                                                                                              export default Dashboard;