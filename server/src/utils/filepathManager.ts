import path from 'node:path';

export class FilepathManager {
  private constructor() {}

  static isAbsolutePath(filePath: string) {
    return path.isAbsolute(filePath);
  }

  static createSourceCodeApath(...filePaths: string[]) {
    const dir = path.join(import.meta.dirname, '..', '..', ...filePaths);
    return dir;
  }

  static createFileExecApath(...filePaths: string[]) {
    const dir = path.join(process.cwd(), ...filePaths);
    return dir;
  }

  static getExtension(filename: string) {
    const ext = path.extname(filename).toLowerCase().trim();
    return ext;
  }
}
