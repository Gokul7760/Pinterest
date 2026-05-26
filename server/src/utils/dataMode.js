import mongoose from "mongoose";

export function usingMemoryStore() {
  return mongoose.connection.readyState !== 1;
}
