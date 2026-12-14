import type { Response } from "express";
const sseResponse = new Map<string, Response>();


export class SseManger {

  private constructor() { }

  public static async sendSseMessage(
    res: Response,
    event: string,
    data: any,
  ) {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }
}
