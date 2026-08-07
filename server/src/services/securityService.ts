import crypto from "node:crypto";
import type { Request, Response } from "express";
import { FilesManager } from "../managers/filesManager.js";
import { CookieManager } from "../managers/cookieManager.js";

export class SecurityService {
  private constructor() {}

  static async logCspReport(report: unknown): Promise<void> {
    const cspReport = JSON.stringify(report, null, 2);
    await FilesManager.writeAfile(cspReport, ["logs", "csp.log"]);
  }
}
