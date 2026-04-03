import { AIService } from "../services/ai.service.js";
import type { Request, Response, NextFunction } from "express";
import type { FileNamesType } from "../utils/filesParser.js";
import type { LlmConfigKeys } from "../configs/llm.configs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { validateAskAiBody } from "../validators/validators.js";

export class AIController {
  private constructor() {}

  static async getAllLlms(req: Request, res: Response, next: NextFunction) {
    try {
      const result = AIService.getAllLlms();
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async getLlmConfig(req: Request, res: Response, next: NextFunction) {
    const llmName = req.params.llmName as string;

    const rawProp = req.query["prop[]"] ?? req.query.prop;
    const prop: LlmConfigKeys[] = Array.isArray(rawProp)
      ? (rawProp as LlmConfigKeys[])
      : rawProp
        ? [rawProp as LlmConfigKeys]
        : [];

    try {
      const result = AIService.getLlmConfig(llmName, ...prop);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async askai(req: Request, res: Response, next: NextFunction) {
    try {
      const { llm, topic, stream, persona, history, files } = validateAskAiBody(req.body);
      const abortController = new AbortController();

      const stopGeneration = () => {
        if (abortController.signal.aborted) {
          return;
        }

        abortController.abort();
        console.log("Client disconnected, aborting AI generation.");
      };

      // console.log("Controller Llm selected:", llm);
      // console.log("Controller Topic received:", topic);
      // console.log("Controller Persona received:", persona);
      // console.log("Controller History received:", history);
      // console.log("Controller AI Files received:", files);

      const result = AIService.askai(llm, topic, persona, stream, history, files, abortController.signal);

      // console.log('ares controller', aires);

      // if (result instanceof ApiResponse) {
      //   return res.status(result.statusCode).json(result.data);
      // }

      req.on("aborted", () => {
        console.log("request abort by client");
        stopGeneration();
        return res.end("Request aborted by client");
      });

      res.on("close", () => {
        console.log("response closed");
      });

      res.on("finish", () => {
        console.log("response finished");
      });

      res.on("error", (err) => {
        console.log("response error", err);
      });

      const firstResult = await result.next();

      // console.log('firsresutl', firstResult);

      if (firstResult.done) {
        // Generator finished immediately with no data
        res.status(204).end();
        return;
      }

      // console.log('sending header');

      res.writeHead(200, {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      });

      // console.log('headers sent');

      res.write(firstResult.value);

      for await (const chunk of result) {
        if (res.destroyed) {
          console.log("Client disconnected, stopping the response stream.");
          stopGeneration();
          break;
        }

        res.write(chunk);
      }

      res.end();
    } catch (err) {
      // console.log('ai error msg', (err as Error).message);
      // throw new Error(`AIController askai failed: ${(err as Error).message}`, { cause: "caused by ai controller" });
      // res.status(500).json({ error: 'Error processing AI response' });
      next(err);
    }
  }
}
