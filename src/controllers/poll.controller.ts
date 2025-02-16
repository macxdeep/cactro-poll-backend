import {Request, Response} from 'express';
import {
  CreatePollPayload,
  CreatePollResponse,
  GetAllPollsResponse
} from '../types/poll';
import {ApiResponse} from '../types/apiResponse';
import {failureResponse, successResponse} from '../utils/commonResponse';
import {MINIMUN_POLL_OPTIONS} from '../constants/poll';
import {toKebabCase} from '../utils';
import Poll, {PollDocument} from '../models/poll.model';

export const getAllPolls = async (
  req: Request<{}, {}, {}, {page: number; limit: number}>,
  res: Response<ApiResponse<GetAllPollsResponse>>
) => {
  try {
    const {limit = 10, page = 1} = req.query;
    const skip = (page - 1) * limit;

    const polls = await Poll.find()
      .sort({createdAt: -1})
      .skip(skip)
      .limit(limit);

    const total = await Poll.countDocuments();

    res.status(200).json(
      successResponse({
        polls: polls,
        count: total,
        limit,
        page
      })
    );
  } catch (error) {
    console.error('Error fetching polls:', error);
    res.status(500).json({success: false, message: 'Internal server error'});
  }
};

export const getPoll = async (
  req: Request<{pollId: string}, {}, {}>,
  res: Response<ApiResponse<PollDocument>>
) => {
  try {
    const {pollId} = req.params;

    const polls = await Poll.findById(pollId).sort({createdAt: -1});

    if (!polls) {
      throw new Error('No Polls found');
    }

    res.status(200).json(successResponse(polls));
  } catch (error) {
    res.status(500).json(failureResponse(error as Error));
  }
};

export const getPollResult = async (
  req: Request<{pollId: string}, {}, {}>,
  res: Response<ApiResponse<PollDocument['votes']>>
) => {
  try {
    const {pollId} = req.params;

    const polls = await Poll.findById(pollId).sort({createdAt: -1});

    if (!polls) {
      throw new Error('No Polls found');
    }

    res.status(200).json(successResponse(polls.votes));
  } catch (error) {
    res.status(500).json(failureResponse(error as Error));
  }
};

export const createPoll = async (
  req: Request<{}, {}, CreatePollPayload>,
  res: Response<ApiResponse<CreatePollResponse>>
) => {
  try {
    const {question, options} = req.body;

    if (!question) {
      res
        .status(400)
        .json(
          failureResponse(new Error('question is required to create poll!'))
        );
    }

    if (options.length < MINIMUN_POLL_OPTIONS) {
      res
        .status(400)
        .json(failureResponse(new Error('minumun two options are required!')));
      return;
    }

    const finalOptions = options.map((option) => ({
      label: option,
      value: toKebabCase(option)
    }));

    const finalVotes = options.map((option) => ({
      value: toKebabCase(option),
      count: 0
    }));

    const poll = new Poll({
      question,
      options: finalOptions,
      votes: finalVotes
    });

    const result = await poll.save();

    res.status(201).json(successResponse(result));
  } catch (error) {
    res.status(500).json(failureResponse(error as Error));
  }
};
