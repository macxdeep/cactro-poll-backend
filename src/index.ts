import express, {Express, Request, Response} from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import pollRouter from './routes/poll.route';
import connectDB from './config/db';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const startServer = async () => {
  try {
    await connectDB();

    app.get('/', (req: Request, res: Response) => {
      res.send('Welcome to Cactro Poll API');
    });

    // ROUTES
    app.use('/poll', pollRouter);

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error: any) {
    console.error('Failed to start the server:', error.message);
    process.exit(1); // Exit process on failure
  }
};

startServer();
