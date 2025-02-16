import {Router} from 'express';
import {
  createPoll,
  getAllPolls,
  getPoll,
  getPollResult
} from '../controllers/poll.controller';

const pollRouter = Router();

pollRouter.post('/', createPoll);
pollRouter.get('/', getAllPolls);
pollRouter.get('/:pollId', getPoll);
pollRouter.get('/result/:pollId', getPollResult);

export default pollRouter;
