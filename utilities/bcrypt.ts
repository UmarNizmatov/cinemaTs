import bcrypt from "bcrypt";
class PasswordWork {
  hash(pass: string): string {
    let hashpass = bcrypt.hashSync(pass, 12);
    return hashpass;
  }
  compare(hashed: string, pass: string): boolean {
    let hashpass = bcrypt.compareSync(pass, hashed);
    return hashpass;
  }
}

export default new PasswordWork();
