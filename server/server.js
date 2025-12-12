import express from 'express';
import cors from 'cors';
import meetingsRouter from "./routes/meetings.js";
import clubsRouter from "./routes/clubs.js";

const app = express();

app.use(cors({ origin: 'http://localhost:5173' })); //Vite dev server
app.use(express.json());

app.use(express.json());


app.use("/api/meetings", meetingsRouter);
app.use("/api/clubs", clubsRouter);

// ROOT HEALTH-CHECK / HELLO
app.get('/', (_req, res) => {
  res.send('Hello World!');
});

// (example) mount your other routes
// import recordRouter from './routes/record.js';
// app.use('/api/records', recordRouter);

const PORT = 5050;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
