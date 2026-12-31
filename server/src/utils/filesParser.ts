import { extractText, getDocumentProxy } from "unpdf";
import mammoth from "mammoth";
import fs from "node:fs/promises";
import { FilepathManager } from "./filepathManager.js";
import type { ExtractedFile } from "../clients/openaiClient.js";

const kSupportedList: Record<string, [string, string]> = {
  ".png": ["image/png", "image_url"],
  ".jpg": ["image/jpeg", "image_url"],
  ".jpeg": ["image/jpeg", "image_url"],
  ".webp": ["image/webp", "image_url"],
  ".mp4": ["video/mp4", "video_url"],
  ".webm": ["video/webm", "video_url"],
  ".mov": ["video/mov", "video_url"],
};

// Get MIME type and mediaType
function mimeType(ext: string) {
  const mimeType = kSupportedList[ext];
  if (!mimeType) {
    return false;
  }
  return mimeType;
}

export type FileNamesType = {
  originalName: string;
  fileName: string;
}[];

type FileNames = FileNamesType[number];

export class Fileparser {
  private constructor() {}

  private static async parseFile(fileNames: FileNames) {
    try {
      const ext = FilepathManager.getExtension(fileNames.fileName);
      const filePath = FilepathManager.createSourceCodeApath(
        "public",
        fileNames.fileName,
      );
      const buffer = await fs.readFile(filePath);

      // if (ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.webp') {
      if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext)) {
        const mime = mimeType(ext);
        if (!mime) {
          console.warn(
            `Unsupported file type for file: ${fileNames.originalName}`,
          );
          return null;
        }

        return {
          type: mime[1],
          [mime[1]]: {
            url: `data:${mime[0]};base64,${buffer.toString("base64")}`,
          },
        };
      }

      if (ext === ".pdf") {
        const pdf = await getDocumentProxy(new Uint8Array(buffer));
        try {
          const { text } = await extractText(pdf, { mergePages: true });
          return {
            type: "text",
            text: ` ${fileNames.originalName} content: ${text}`,
          };
        } finally {
          await pdf.loadingTask.destroy();
        }
      }

      if (ext === ".docx") {
        const result = await mammoth.extractRawText({ buffer: buffer });
        return {
          type: "text",
          text: ` ${fileNames.originalName} content: ${result.value}`,
        };
      }

      if (ext === ".txt") {
        const result = buffer.toString("utf-8");
        return {
          type: "text",
          text: ` ${fileNames.originalName} content: ${result}`,
        };
      }

      console.warn(`Unsupported file type for file: ${fileNames.originalName}`);
      return null;
    } catch (err: any) {
      console.warn(
        `Failed to parse file ${fileNames.originalName}: ${err?.message || "Unknown error"}`,
      );
      return null;
    }
  }

  static async extractText(fileNames: FileNamesType): Promise<ExtractedFile> {
    const settled = await Promise.allSettled(
      fileNames.map((fns) => this.parseFile(fns)),
    );

    const results: any[] = [];
    for (const item of settled) {
      if (item.status === "fulfilled" && item.value) {
        results.push(item.value);
      }
    }

    return results;
  }
}

/* const arr = [
  { originalName: 'image.png', fileName: '0ead51db-d4ad-4ab1-b980-2393e6f8cbeb.png' },
  { originalName: 'image.webp', fileName: '4d4574fe-7225-4aea-bddd-241744596acf.webp' },
  { originalName: 'image.jpg', fileName: '8925bcbc-fe4e-41ff-a5fb-9c3f6c43b91a.jpg' },
  { originalName: 'document.pdf', fileName: 'tests.pdf' },
  { originalName: 'document.docx', fileName: 'test.docx' },
  { originalName: 'text.txt', fileName: 'test.txt' }
];

const res = await Fileparser.extractText(arr);
console.log(res); */
