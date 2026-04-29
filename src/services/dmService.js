import { findUserById } from '../repositories/userRepository.js';
import {
  createDmWithMembers,
  findDmsByUserId,
  findDmById,
  findDmMembership,
  findDmBetweenUsers,
  updateDmById,
  deleteDmById
} from '../repositories/dmRepository.js';
import { appError } from '../utils/appError.js';

export const createDmForUser = async (userId, targetUserId) => {
  if (userId === targetUserId) {
    throw appError('You cannot create a DM with yourself', 400);
  }

  const targetUser = await findUserById(targetUserId);

  if (!targetUser) {
    throw appError('Target user not found', 404);
  }

  const existingDm = await findDmBetweenUsers(userId, targetUserId);

  if (existingDm) {
    throw appError('A DM thread between these users already exists', 409);
  }

  return createDmWithMembers(userId, targetUserId);
};

export const getDmsForUser = async userId => {
  return findDmsByUserId(userId);
};

export const getDmForUser = async (userId, dmId) => {
  const dm = await findDmById(dmId);

  if (!dm) {
    throw appError('DM thread not found', 404);
  }

  const membership = await findDmMembership(userId, dmId);

  if (!membership) {
    throw appError('You are not a participant in this DM thread', 403);
  }

  return dm;
};

export const updateDmForUser = async (userId, dmId) => {
  const dm = await findDmById(dmId);

  if (!dm) {
    throw appError('DM thread not found', 404);
  }

  const membership = await findDmMembership(userId, dmId);

  if (!membership) {
    throw appError('You are not a participant in this DM thread', 403);
  }

  return updateDmById(dmId);
};

export const deleteDmForUser = async (userId, dmId) => {
  const dm = await findDmById(dmId);

  if (!dm) {
    throw appError('DM thread not found', 404);
  }

  const membership = await findDmMembership(userId, dmId);

  if (!membership) {
    throw appError('You are not a participant in this DM thread', 403);
  }

  return deleteDmById(dmId);
};