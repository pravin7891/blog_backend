import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { jwtConstants } from '../auth/constants';
import * as crypto from 'crypto';
import * as fs from 'fs';

export const hashPassword = async (password) => {
  if (!password) {
    return null;
  }
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  return hashed;
};

export const comparePassword = async (
  password: string | null,
  hashedPassword: string | null,
): Promise<boolean> => {
  if (!password || !hashedPassword) {
    return false;
  }
  const compareRes = await bcrypt.compare(password, hashedPassword);
  return compareRes;
};

export const getJWTToken = async (payload: any) => {
  return jwt.sign(payload, jwtConstants.secret, {
    expiresIn: jwtConstants.expiresIn,
  });
};

export const generateRandom = (length) => {
  let result = '';
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};

export const generateUuid = (): string => {
  return crypto.randomUUID();
};

export const getPath = (p: string) => {
  if (p) return p.split('\\').slice(1).join('/');
  return null;
};

export const setDestination = (req, file, path) => {
  if (!fs.existsSync(path)) {
    fs.mkdirSync(path, { recursive: true });
  }
  return path;
};

export const imageFileFilter = (req, file, callback) => {
  if (!file.originalname.match(/\.(jpg|jpeg|gif)$/)) {
    req.fileValidationError = 'Only image files are allowed!';
    return callback(null, false);
  }
  callback(null, true);
};
