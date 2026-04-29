import {
  createDmForUser,
  getDmsForUser,
  getDmForUser,
  updateDmForUser,
  deleteDmForUser
} from '../services/dmService.js';

export const createDm = async (req, res, next) => {
  try {
    const dm = await createDmForUser(req.user.id, req.body.targetUserId);

    res.status(201).json(dm);
  } catch (error) {
    next(error);
  }
};

export const getDms = async (req, res, next) => {
  try {
    const dms = await getDmsForUser(req.user.id);

    res.status(200).json(dms);
  } catch (error) {
    next(error);
  }
};

export const getDm = async (req, res, next) => {
  try {
    const dm = await getDmForUser(req.user.id, Number(req.params.id));

    res.status(200).json(dm);
  } catch (error) {
    next(error);
  }
};

export const updateDm = async (req, res, next) => {
  try {
    const dm = await updateDmForUser(req.user.id, Number(req.params.id));

    res.status(200).json(dm);
  } catch (error) {
    next(error);
  }
};

export const deleteDm = async (req, res, next) => {
  try {
    const dm = await deleteDmForUser(req.user.id, Number(req.params.id));

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};