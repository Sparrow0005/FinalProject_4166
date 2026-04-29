import prisma from '../config/db.js';

export const createMessage = data => {
  return prisma.message.create({
    data
  });
};

export const findMessageById = id => {
  return prisma.message.findUnique({
    where: { id }
  });
};

export const findMessagesByGroup = groupId => {
  return prisma.message.findMany({
    where: { groupId },
    orderBy: { createdAt: 'asc' }
  });
};

export const findMessagesByThread = threadId => {
  return prisma.message.findMany({
    where: { threadId },
    orderBy: { createdAt: 'asc' }
  });
};

export const updateMessageById = (id, data) => {
  return prisma.message.update({
    where: { id },
    data
  });
};

export const deleteMessageById = id => {
  return prisma.message.delete({
    where: { id }
  });
};