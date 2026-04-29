import {
  createGroupWithOwner,
  findVisibleGroups,
  findGroupById,
  findGroupMembership,
  updateGroupById,
  deleteGroupById
} from '../repositories/groupRepository.js';
import { appError } from '../utils/appError.js';

const canViewGroup = (group, membership) => {
  return group.visibility === 'PUBLIC' || Boolean(membership);
};

const canUpdateGroup = (group, membership, userId) => {
  return group.ownerId === userId || membership?.role === 'ADMIN';
};

export const createGroupForUser = async (userId, data) => {
  return createGroupWithOwner(userId, {
    name: data.name,
    description: data.description || null,
    visibility: data.visibility || 'PRIVATE'
  });
};

export const getVisibleGroupsForUser = async userId => {
  return findVisibleGroups(userId);
};

export const getGroupForUser = async (userId, groupId) => {
  const group = await findGroupById(groupId);

  if (!group) {
    throw appError('Group not found', 404);
  }

  const membership = await findGroupMembership(userId, groupId);

  if (!canViewGroup(group, membership)) {
    throw appError('You do not have access to this group', 403);
  }

  return group;
};

export const updateGroupForUser = async (userId, groupId, data) => {
  const group = await findGroupById(groupId);

  if (!group) {
    throw appError('Group not found', 404);
  }

  const membership = await findGroupMembership(userId, groupId);

  if (!canUpdateGroup(group, membership, userId)) {
    throw appError('You are not authorized to update this group', 403);
  }

  return updateGroupById(groupId, {
    name: data.name,
    description: data.description,
    visibility: data.visibility
  });
};

export const deleteGroupForUser = async (userId, groupId) => {
  const group = await findGroupById(groupId);

  if (!group) {
    throw appError('Group not found', 404);
  }

  if (group.ownerId !== userId) {
    throw appError('Only the group owner can delete this group', 403);
  }

  return deleteGroupById(groupId);
};