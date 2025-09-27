import dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT || 3000;
export const JWT_SECRET = process.env.JWT_SECRET || 'change_me';
export const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
export const ORIGIN = process.env.ORIGIN || 'http://localhost:4200';
