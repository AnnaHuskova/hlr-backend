/**
 * Example function to generate errors like this: createError(404, "Not found")
 * @param status HTTP response status code
 * @param message Text message to attack to the code
 * @returns 
 */
class CustomError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function createError(status: number, message: string) {
  const err = new CustomError(status, message);
  return err;
};

export default createError;
import dotenv from "dotenv";

dotenv.config();

const {
  PORT,
  DB_PROTOCOL,
  DB_READONLY_USERNAME,
  DB_READONLY_SEC,
  DB_HOST: DB_ADDRESS,
} = process.env;

const DB_HOST:string = `${DB_PROTOCOL}${DB_READONLY_USERNAME}:${DB_READONLY_SEC}${DB_ADDRESS}`;

export {
  PORT,
  DB_HOST,
};
