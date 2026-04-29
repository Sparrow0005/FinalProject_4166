import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { createUser, findUserByEmail, findUserByUsername } from '../repositories/userRepository.js';
import { appError } from '../utils/appError.js';

const createToken = user => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  );
};

const sanitizeUser = user => {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
};

export const signupUser = async data => {
  const existingEmail = await findUserByEmail(data.email);

  if (existingEmail) {
    throw appError('Email already in use', 409);
  }

  const existingUsername = await findUserByUsername(data.username);

  if (existingUsername) {
    throw appError('Username already in use', 409);
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await createUser({
    username: data.username,
    email: data.email,
    password: hashedPassword
  });

  const token = createToken(user);

  return {
    user: sanitizeUser(user),
    token
  };
};

export const loginUser = async data => {
  const user = await findUserByEmail(data.email);

  if (!user) {
    throw appError('Invalid email or password', 401);
  }

  const passwordMatches = await bcrypt.compare(data.password, user.password);

  if (!passwordMatches) {
    throw appError('Invalid email or password', 401);
  }

  const token = createToken(user);

  return {
    user: sanitizeUser(user),
    token
  };
};