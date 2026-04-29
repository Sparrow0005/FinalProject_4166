import 'dotenv/config';
import bcrypt from 'bcrypt';
import prisma from '../src/config/db.js';

const main = async () => {
  await prisma.message.deleteMany();
  await prisma.dmMember.deleteMany();
  await prisma.dm.deleteMany();
  await prisma.groupMember.deleteMany();
  await prisma.group.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('Password123!', 12);

  const admin = await prisma.user.create({
    data: {
      username: 'adminUser',
      email: 'admin@example.com',
      password,
      role: 'ADMIN'
    }
  });

  const user1 = await prisma.user.create({
    data: {
      username: 'userOne',
      email: 'user1@example.com',
      password,
      role: 'USER'
    }
  });

  const user2 = await prisma.user.create({
    data: {
      username: 'userTwo',
      email: 'user2@example.com',
      password,
      role: 'USER'
    }
  });

  const group = await prisma.group.create({
    data: {
      name: 'Seed Group',
      description: 'Preloaded group',
      visibility: 'PRIVATE',
      ownerId: user1.id,
      members: {
        create: [
          {
            userId: user1.id,
            role: 'ADMIN'
          },
          {
            userId: user2.id,
            role: 'MEMBER'
          }
        ]
      }
    }
  });

  const dm = await prisma.dm.create({
    data: {
      members: {
        create: [
          { userId: user1.id },
          { userId: user2.id }
        ]
      }
    }
  });

  await prisma.message.createMany({
    data: [
      {
        content: 'Seed group message',
        authorId: user1.id,
        groupId: group.id
      },
      {
        content: 'Seed DM message',
        authorId: user2.id,
        threadId: dm.id
      }
    ]
  });

  console.log('Seed complete');
};

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());