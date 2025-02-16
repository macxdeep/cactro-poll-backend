import {PollDocument} from '../models/poll.model';

export interface CreatePollPayload {
  question: string;
  options: string[];
}

export interface GetAllPollsResponse {
  polls: PollDocument[];
  page: number;
  limit: number;
  count: number;
}

export interface CreatePollResponse {}
