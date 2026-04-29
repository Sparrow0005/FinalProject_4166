import {
  createMessageForUser,
  getMessagesForUser,
  getMessageForUser,
  updateMessageForUser,
  deleteMessageForUser
} from '../services/messageService.js';

export const createMessage = async (req, res, next) => {
  try {
    const message = await createMessageForUser(req.user.id, req.body);

    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const messages = await getMessagesForUser(req.user.id, req.query);

    res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

export const getMessage = async (req, res, next) => {
  try {
    const message = await getMessageForUser(req.user.id, Number(req.params.id));

    res.status(200).json(message);
  } catch (error) {
    next(error);
  }
};

export const updateMessage = async (req, res, next) => {
  try {
    const message = await updateMessageForUser(req.user.id, Number(req.params.id), req.body);

    res.status(200).json(message);
  } catch (error) {
    next(error);
  }
};

export const deleteMessage = async (req, res, next) => {
  try {
    const message = await deleteMessageForUser(req.user.id, Number(req.params.id));

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};