import { access, constants, mkdir, writeFile, appendFile, readFile } from 'fs/promises';
import { FilepathManager } from '../utils/filepathManager.js';

export class FilesManager {
  private constructor() {}

  static {
    FilesManager.createDir(['logs']);
    FilesManager.createDir(['public']);
  }

  static async doesFileExists(filePath: string) {
    try {
      await access(filePath, constants.F_OK);
      return true;
    } catch {
      return false;
    }
  }

  static async createDir(dirPaths: string[]) {
    const dirAbsolutePath = FilepathManager.createSourceCodeApath(...dirPaths);
    return await mkdir(dirAbsolutePath, { recursive: true });
  }

  static async readAfile(filePath: string) {
    try {
      const content = await readFile(filePath, { encoding: 'utf8' });
      return content;
    } catch (error) {
      // console.error(`Error reading file at ${filePath}:`, error);
      throw error;
    }
  }

  static async writeAfile(content: any, filepaths: string[]) {
    const filepath = FilepathManager.createSourceCodeApath(...filepaths);

    const fullContent = {
      timestamp: new Date().toLocaleString('en-IN', { hour12: false }),
      content: content
    };

    await appendFile(filepath, `${JSON.stringify(fullContent, null, 2)}\n\n`, { encoding: 'utf8' });
  }
}
