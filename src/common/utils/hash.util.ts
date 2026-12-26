import * as bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export class HashUtil {
  static async hash(data: string) {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    return bcrypt.hash(data, salt);
  }

  static async compare(data: string, encrypted: string) {
    return bcrypt.compare(data, encrypted);
  }
}
