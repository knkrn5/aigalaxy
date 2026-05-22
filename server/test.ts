import crypto, { pbkdf2Sync } from 'crypto';

export class Hash {
  constructor() {
    throw new Error('Hasher class cannot be instantiated');
  }

  static hashPassword(password: string): string {
    const hashstr = crypto.createHash('sha256').update(password).digest('base64url');
    return hashstr;
  }

  /* static compareHash(oldHash: string, newString: string): boolean {
    const newHash = Hash.hashPassword(newString);
    return oldHash === newHash;
  } */

  static hashHasher(password: string): string {
    const salt = crypto.randomBytes(16);
    const saltBase64url = salt.toString('base64url');
    const hashedbuffer = crypto.pbkdf2Sync(password, salt, 268467, 32, 'sha256');
    // console.log('2', hashedbuffer.toString('base64url'));
    const hashedStr = hashedbuffer.toString('base64url');
    return hashedStr + '.' + saltBase64url;
  }

  static compareHash(oldHash: string, newString: string): boolean {
    const [oldHashedStr, saltBase64url] = oldHash.split('.');
    if (!oldHashedStr || !saltBase64url) {
      throw new Error('Both hash and salt are required for comparison');
    }
    const salt = Buffer.from(saltBase64url, 'base64url');
    const newHashedBuffer = crypto.pbkdf2Sync(newString, salt, 268467, 32, 'sha256');
    const newHashedStr = newHashedBuffer.toString('base64url');
    return oldHashedStr === newHashedStr;
  }
}
