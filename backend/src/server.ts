import app from "./app.ts";

const PORT = 5220;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
