import express from 'express';
import { PORT } from './config/env.ts';
import authrouter from './routes/auth.routes.ts';
import connectToDatabase from './mongodb/mongodb.ts'
const app = express();

app.use(express.json());
app.use('/api/v1/users', authrouter);


app.listen(PORT, async () =>  {
  console.log("application running on 3000");
  connectToDatabase();
});

export default app;
