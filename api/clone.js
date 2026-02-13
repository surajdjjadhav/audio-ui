export default async function handler(req, res) {

  const railway = await fetch(
    "https://xtts-server-production.up.railway.app/clone",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    }
  );

  const buffer = await railway.arrayBuffer();

  res.setHeader("Content-Type", "audio/wav");
  res.send(Buffer.from(buffer));
}
