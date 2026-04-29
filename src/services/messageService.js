import {
  createMessage,
  findMessageById,
  findMessagesByGroup,
  findMessagesByThread,
  updateMessageById,
  deleteMessageById
} from '../repositories/messageRepository.js';
import { findGroupMembership, findGroupById } from '../repositories/groupRepository.js';
import { findDmMembership, findDmById } from '../repositories/dmRepository.js';
import { appError } from '../utils/appError.js';

const validateTarget = (groupId, threadId) => {
  if ((!groupId && !threadId) || (groupId && threadId)) {
    throw appError('Must provide either groupId or threadId, not both', 400);
  }
};

export const createMessageForUser = async (userId, data) => {
  const { content, groupId, threadId } = data;

  validateTarget(groupId, threadId);

  if (!content || content.trim() === '') {
    throw appError('Message content is required', 400);
  }

  if (groupId) {
    const group = await findGroupById(groupId);

    if (!group) {
      throw appError('Group not found', 404);
    }

    const membership = await findGroupMembership(userId, groupId);

    if (!membership) {
      throw appError('You are not a member of this group', 403);
    }
  }

  if (threadId) {
    const dm = await findDmById(threadId);

    if (!dm) {
      throw appError('DM thread not found', 404);
    }

    const membership = await findDmMembership(userId, threadId);

    if (!membership) {
      throw appError('You are not a participant in this DM', 403);
    }
  }

  return createMessage({
    content,
    authorId: userId,
    groupId: groupId || null,
    threadId: threadId || null
  });
};

export const getMessagesForUser = async (userId, query) => {
  const { groupId, threadId } = query;

  validateTarget(groupId, threadId);

  if (groupId) {
    const membership = await findGroupMembership(userId, Number(groupId));

    if (!membership) {
      throw appError('Access denied to group messages', 403);
    }

    return findMessagesByGroup(Number(groupId));
  }

  if (threadId) {
    const membership = await findDmMembership(userId, Number(threadId));

    if (!membership) {
      throw appError('Access denied to DM messages', 403);
    }

    return findMessagesByThread(Number(threadId));
  }
};

export const getMessageForUser = async (userId, messageId) => {
  const message = await findMessageById(messageId);

  if (!message) {
    throw appError('Message not found', 404);
  }

  if (message.groupId) {
    const membership = await findGroupMembership(userId, message.groupId);

    if (!membership) {
      throw appError('Access denied', 403);
    }
  }

  if (message.threadId) {
    const membership = await findDmMembership(userId, message.threadId);

    if (!membership) {
      throw appError('Access denied', 403);
    }
  }

  return message;
};

export const updateMessageForUser = async (userId, messageId, data) => {
  const message = await findMessageById(messageId);

  if (!message) {
    throw appError('Message not found', 404);
  }

  if (message.authorId !== userId) {
    throw appError('Only the author can edit this message', 403);
  }

  if (!data.content || data.content.trim() === '') {
    throw appError('Content cannot be empty', 400);
  }

  return updateMessageById(messageId, {
    content: data.content
  });
};

export const deleteMessageForUser = async (userId, messageId) => {
  const message = await findMessageById(messageId);

  if (!message) {
    throw appError('Message not found', 404);
  }

  if (message.authorId === userId) {
    return deleteMessageById(messageId);
  }

  if (message.groupId) {
    const group = await findGroupById(message.groupId);

    const membership = await findGroupMembership(userId, message.groupId);

    if (group.ownerId === userId || membership?.role === 'ADMIN') {
      return deleteMessageById(messageId);
    }
  }

  throw appError('Not authorized to delete this message', 403);
};