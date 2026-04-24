// api/api.js
export const getPatients = async () => {
  const encoded = btoa("coalition:skills-test");

  const res = await fetch(
    "https://fedskillstest.coalitiontechnologies.workers.dev",
    {
      headers: {
        Authorization: `Basic ${encoded}`,
      },
    }
  );

  if (!res.ok) throw new Error("API failed");

  return res.json();
};
