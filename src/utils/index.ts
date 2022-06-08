import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { jwtConstants } from '../auth/constants';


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
