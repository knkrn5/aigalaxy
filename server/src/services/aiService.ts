import { LlmConfigs } from "../configs/llmConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { Fileparser } from "../utils/filesParser.js";
import type { FileNamesType } from "../utils/filesParser.js";
import type { LlmConfigKeys, fullLlmConfigType } from "../configs/llmConfigs.js";
import { openaiClientLlm } from "../clients/openaiClient.js"; import { PersonaConfigs, type PersonaKeys } from "../configs/personaConfigs.js";
import { createMessage } from "../utils/messageBuilder.js";
import { DebateService } from "./debateService.js";
import { AppError } from "../dtos/appError.js";
import { UsageService } from "./usageService.js";
import { UsageManager } from "../managers/usageManager.js";

export class AIService {
  private constructor() { }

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
      if (chunk.type === "fullMsg") {
        fullMsg = chunk.value;

        if (stream) continue;
      }

      if (chunk.type === "usage") {
        console.log("token usage from service", chunk.value);
        UsageManager.updateUsage(userId, chunk.value).catch((error) => {
          console.error("Error while updating usage", error);
        });

        continue;
      }

      yield chunk;
    }

    const createdMessage = createMessage(role, llm, fullMsg);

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
      DebateService.saveDebateMsg(userId, debateId, createdMessage).catch((error) => {
        console.error("Error while saving debate msg", error);
      });
    }
  }
}
