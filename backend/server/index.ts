import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

app.get("/api/hello", (req: Request, res: Response) => {
  res.json({ message: "Hello from TS Express backend!" });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
//largest country in world
//india is 7th largst country

// china is second largest country in world