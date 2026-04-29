import prisma from '../config/db.js';

const dmInclude = {
  members: {
    select: {
      id: true,
      userId: true,
      threadId: true,
      joinedAt: true,
      user: {
        select: {
          id: true,
          username: true,
          email: true
        }
      }
    }
  }
};

export const createDmWithMembers = (userId, targetUserId) => {
  return prisma.dm.create({
    data: {
      members: {
        create: [
          {
            userId
          },
          {
            userId: targetUserId
          }
        ]
      }
    },
    include: dmInclude
  });
};

export const findDmsByUserId = userId => {
  return prisma.dm.findMany({
    where: {
      members: {
        some: {
          userId
        }
      }
    },
    include: dmInclude,
    orderBy: {
      updatedAt: 'desc'
    }
  });
};

export const findDmById = id => {
  return prisma.dm.findUnique({
    where: {
      id
    },
    include: dmInclude
  });
};

export const findDmMembership = (userId, threadId) => {
  return prisma.dmMember.findUnique({
    where: {
      userId_threadId: {
        userId,
        threadId
      }
    }
  });
};

export const findDmBetweenUsers = async (userId, targetUserId) => {
  const dms = await prisma.dm.findMany({
    where: {
      AND: [
        {
          members: {
            some: {
              userId
            }
          }
        },
        {
          members: {
            some: {
              userId: targetUserId
            }
          }
        }
      ]
    },
    include: {
      members: true
    }
  });

  return dms.find(dm => dm.members.length === 2) || null;
};

export const updateDmById = id => {
  return prisma.dm.update({
    where: {
      id
    },
    data: {
      updatedAt: new Date()
    },
    include: dmInclude
  });
};

export const deleteDmById = id => {
  return prisma.dm.delete({
    where: {
      id
    }
  });
};