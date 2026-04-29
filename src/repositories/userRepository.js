import prisma from '../config/db.js';

export const createUser = data => {
  return prisma.user.create({
    data
  });
};

export const findUserByEmail = email => {
  return prisma.user.findUnique({
    where: {
      email
    }
  });
};

export const findUserByUsername = username => {
  return prisma.user.findUnique({
    where: {
      username
    }
  });
};

export const findUserById = id => {
  return prisma.user.findUnique({
    where: {
      id
    }
  });
};