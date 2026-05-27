const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export async function askAI(message) {

  try {

      const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
                  {
                          method: "POST",

                                  headers: {
                                            "Content-Type": "application/json",

                                                      Authorization: `Bearer ${API_KEY}`,
                                                              },

                                                                      body: JSON.stringify({
                                                                                model: "openai/gpt-3.5-turbo",

                                                                                          messages: [
                                                                                                      {
                                                                                                                    role: "user",
                                                                                                                                  content: message,
                                                                                                                                              },
                                                                                                                                                        ],
                                                                                                                                                                }),
                                                                                                                                                                      }
                                                                                                                                                                          );

                                                                                                                                                                              const data = await response.json();

                                                                                                                                                                                  console.log(data);

                                                                                                                                                                                      if (data.error) {
                                                                                                                                                                                            return "AI Error: " + data.error.message;
                                                                                                                                                                                                }

                                                                                                                                                                                                    return (
                                                                                                                                                                                                          data.choices?.[0]?.message?.content ||
                                                                                                                                                                                                                "No AI reply"
                                                                                                                                                                                                                    );

                                                                                                                                                                                                                      } catch (error) {

                                                                                                                                                                                                                          return "AI Error: " + error.message;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            }