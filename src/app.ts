import express , { Application, Request, Response } from 'express';
import todoRoutes from "./routes/todo.routes";

const app: Application = express();
app.use(express.json());

app.use("/api/v1", todoRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello TypeScript 🚀");
});



export default app;
