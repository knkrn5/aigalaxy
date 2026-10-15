import { LlmConfigs } from "../configs/llmConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { Fileparser } from "../utils/filesParser.js";
import type { FileNamesType } from "../utils/filesParser.js";
import type { LlmConfigKeys, fullLlmConfigType } from "../configs/llmConfigs.js";
import { openaiClientLlm } from "../clients/openaiClient.js";
import { PersonaConfigs, type PersonaKeys } from "../configs/personaConfigs.js";
import { createMessage } from "../utils/messageBuilder.js";
import { DebateService } from "./debateService.js";
import { AppError } from "../dtos/appError.js";

export class AIService {
  private constructor() {}

  // static init(): ApiResponse {
  //   const debateId = crypto.randomUUID();
  //   return new ApiResponse(200, true, "AI Service initialized", { debateId });
  // }

  static getAllLlms(): ApiResponse {
    const models = LlmConfigs.getAllLlms();
    return new ApiResponse(200, true, "Models retrieved successfully", models);
  }

  static getLlmConfig(llmName: string, ...props: LlmConfigKeys[]): ApiResponse {
    const modelConfig = LlmConfigs.getLlmConfig(llmName);
    if (!modelConfig) {
      return new ApiResponse(404, false, "Model configuration not found", `${llmName} configuration not found`);
    }

    if (props.length > 0) {
      const filteredConfig: any = {};
      for (const prop of props) {
        filteredConfig[prop] = modelConfig[prop];
      }
      return new ApiResponse(200, true, "Model specific configuration retrieved successfully", filteredConfig);
    }

    return new ApiResponse(200, true, "Model configuration retrieved successfully", modelConfig);
  }

  static async *askai(
    llm: string,
    topic: string,
    persona: PersonaKeys,
    stream: boolean,
    history: any[],
    files: FileNamesType,
    signal: AbortSignal,
    userId: string,
    debateId?: string,
  ) {
    const role = persona === "proDebater" ? "user" : "assistant";

    const fullLlmConfig = LlmConfigs.getFullLlmConfig(llm);
    const extractedContents = await Fileparser.extractText(files);

    const personaPrompt = PersonaConfigs.getPersonaPrompt(persona);

    let aires = openaiClientLlm(fullLlmConfig, topic, personaPrompt, stream, history, signal, extractedContents);

    let fullMsg = {
      reasoning: "",
      content: "",
    };

    for await (const chunk of aires) {
      // console.log("Answer chunk from service:", chunk);

      if (chunk.type === "fullMsg") {
        fullMsg = chunk.value;

        /*   if (history.length === 0 && persona !== "titleGenerator") {
          // const titleRes = openaiClientLlm(fullLlmConfig, topic, "titleGenerator", false, [], signal, []);
          DebateService.saveDebateTitle(userId, debateId, fullMsg.content);
        } */

        if (stream) continue;
      }
      yield chunk;
    }

    const createdMessage = createMessage(role, llm, fullMsg);
    console.log("receive persona in service", persona);
    /*  if (persona === "titleGenerator") {
      DebateService.saveDebateTitle(userId, debateId, fullMsg.content);
    } else if (persona !== "isDebatable") {
      if (!debateId) {
        throw new AppError({ statusCode: 403, message: "Debate id is required" });
      }
      DebateService.saveDebateMsg(userId, debateId, createdMessage);
      DebateService.saveDebateTitle(userId, debateId, fullMsg.content);
    } */

    if (persona === "checkDebateTitle") {
      if (!debateId) {
        throw new AppError({ statusCode: 403, message: "Debate id is required" });
      }

      if (fullMsg.content !== "false") {
        DebateService.saveDebateTitle(userId, debateId, topic, fullMsg.content).catch((error) => {
          console.error("Error while saving debate msg", error);
        });
      }
    }

    if (persona !== "checkDebateTitle") {
      if (!debateId) {
        throw new AppError({ statusCode: 403, message: "Debate id is required" });
      }
      // await DebateService.saveDebateMsg(userId, debateId, createdMessage);
      DebateService.saveDebateMsg(userId, debateId, createdMessage).catch((error) => {
        console.error("Error while saving debate msg", error);
      });
      /*  if (history.length === 0) {
        const resolvedDebateId = debateId;

        // A title is optional metadata. Do not let its provider or database
        // failure interrupt the already-started AI response stream.
        void (async () => {
          try {
            const titleLlmConfig = LlmConfigs.getFullLlmConfig("openai/gpt-oss-120b:fastest");
            const titlePrompt = PersonaConfigs.getPersonaPrompt("titleGenerator");
            const titleSignal = new AbortController().signal;
            const titleRes = openaiClientLlm(
              titleLlmConfig,
              topic,
              titlePrompt,
              false,
              history,
              titleSignal,
              [],
            );

            for await (const chunk of titleRes) {
              if (chunk.type === "fullMsg") {
                await DebateService.saveDebateTitle(userId, resolvedDebateId, topic, chunk.value.content);
              }
            }
          } catch (error) {
            console.error("Title generation failed:", error);
          }
        })();
      } */
    }
  }
}
