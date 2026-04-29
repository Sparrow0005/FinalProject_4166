import {
  createGroupForUser,
  getVisibleGroupsForUser,
  getGroupForUser,
  updateGroupForUser,
  deleteGroupForUser
} from '../services/groupService.js';

export const createGroup = async (req, res, next) => {
  try {
    const group = await createGroupForUser(req.user.id, req.body);

    res.status(201).json(group);
  } catch (error) {
    next(error);
  }
};

export const getGroups = async (req, res, next) => {
  try {
    const groups = await getVisibleGroupsForUser(req.user.id);

    res.status(200).json(groups);
  } catch (error) {
    next(error);
  }
};

export const getGroup = async (req, res, next) => {
  try {
    const group = await getGroupForUser(req.user.id, Number(req.params.id));

    res.status(200).json(group);
  } catch (error) {
    next(error);
  }
};

export const updateGroup = async (req, res, next) => {
  try {
    const group = await updateGroupForUser(req.user.id, Number(req.params.id), req.body);

    res.status(200).json(group);
  } catch (error) {
    next(error);
  }
};

export const deleteGroup = async (req, res, next) => {
  try {
    const group = await deleteGroupForUser(req.user.id, Number(req.params.id));

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};