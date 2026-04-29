import prisma from '../config/db.js';

const groupInclude = {
  owner: {
    select: {
      id: true,
      username: true,
      email: true
    }
  },
  members: {
    select: {
      id: true,
      userId: true,
      groupId: true,
      role: true,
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

export const createGroupWithOwner = (userId, data) => {
  return prisma.group.create({
    data: {
      ...data,
      ownerId: userId,
      members: {
        create: {
          userId,
          role: 'ADMIN'
        }
      }
    },
    include: groupInclude
  });
};

export const findVisibleGroups = userId => {
  return prisma.group.findMany({
    where: {
      OR: [
        {
          visibility: 'PUBLIC'
        },
        {
          members: {
            some: {
              userId
            }
          }
        }
      ]
    },
    include: groupInclude,
    orderBy: {
      createdAt: 'desc'
    }
  });
};

export const findGroupById = id => {
  return prisma.group.findUnique({
    where: {
      id
    },
    include: groupInclude
  });
};

export const findGroupMembership = (userId, groupId) => {
  return prisma.groupMember.findUnique({
    where: {
      userId_groupId: {
        userId,
        groupId
      }
    }
  });
};

export const updateGroupById = (id, data) => {
  return prisma.group.update({
    where: {
      id
    },
    data,
    include: groupInclude
  });
};

export const deleteGroupById = id => {
  return prisma.group.delete({
    where: {
      id
    }
  });
};