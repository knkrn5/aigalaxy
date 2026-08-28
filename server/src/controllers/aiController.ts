import { AIService } from "../services/aiService.js";
import type { Request, Response, NextFunction } from "express";
import type { FileNamesType } from "../utils/filesParser.js";
import type { LlmConfigKeys } from "../configs/llmConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { AiValidator } from "../validators/aiValidator.js";


export class AIController {
  private constructor() {}

  // static async init(req: Request, res: Response, next: NextFunction) {
  //   try {
  //     const result = AIService.init();
  //     res.status(result.statusCode).json(result.data);
  //   } catch (err) {
  //     next(err);
  //   }
  // }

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
      const { debateId, llm, topic, stream, persona, history, files } = AiValidator.askAiBodySchema.parse(req.body);
      const userId = req.sessionData.userId;
      const abortController = new AbortController();

      const stopGeneration = () => {
        if (abortController.signal.aborted) {
          return;
        }

        abortController.abort();
      };

      // console.log("Controller Llm selected:", llm);
      // console.log("Controller Topic received:", topic);
      // console.log("Controller Persona received:", persona);
      // console.log("Controller History received:", history);
      // console.log("Controller AI Files received:", files);

      const result = AIService.askai(
        llm,
        topic,
        persona,
        stream,
        history,
        files,
        abortController.signal,
        userId,
        debateId,
      );

      // console.log('ares controller', aires);

      // if (result instanceof ApiResponse) {
      //   return res.status(result.statusCode).json(result.data);
      // }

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

      // res.write(firstResult.value);
      res.write(JSON.stringify(firstResult.value) + "\n");

      for await (const chunk of result) {
        if (res.destroyed) {
          stopGeneration();
          // break;
        }

        // res.write(JSON.stringify(chunk));
        res.write(JSON.stringify(chunk) + "\n");
      }

      res.end();
      console.log("ai end msg from controller");
    } catch (err) {
      next(err);
    }
  }
}
