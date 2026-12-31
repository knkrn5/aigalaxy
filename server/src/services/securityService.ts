// import { FilesManager } from "../managers/filesManager.js";

export class SecurityService {
  private constructor() { }

  static async logCspReport(report: unknown): Promise<void> {
    const cspReport = JSON.stringify(report, null, 2);
    // await FilesManager.writeAfile(cspReport, ["logs", "csp.log"]);
    console.log("CSP Report:", cspReport);
  }
}
