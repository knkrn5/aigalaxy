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
    debateId: string,
  ) {
    const role = persona === "proDebater" ? "user" : "assistant";
    const modelConfig = LlmConfigs.getLlmConfig(llm);
    if (!modelConfig) {
      throw new AppError({
        statusCode: 404,
        message: `Model configuration for ${llm} not found`,
      });
    }

    const fullLlmConfig = {
      ...modelConfig,
      ...LlmConfigs.getLlmProviderAuthConfig(modelConfig.provider),
    };

    const extractedContents = await Fileparser.extractText(files);

    const personaPrompt = PersonaConfigs.getPersonaPrompt(persona);
    // console.log("persona prompt", personaPrompt);

    let aires = openaiClientLlm(fullLlmConfig, topic, personaPrompt, stream, history, signal, extractedContents);

    let fullMsg = {
      reasoning: "",
      content: "",
    };

    for await (const chunk of aires) {
      // console.log("Answer chunk from service:", chunk);

      if (chunk.type === "fullMsg") {
        // fullMsg.fullMsg.reasoning = chunk.value.reasoning;
        // fullMsg.fullMsg.content = chunk.value.content;
        fullMsg = chunk.value;

        if (stream) continue;
      }
      yield chunk;
      // yield new ApiResponse(200, true, 'AI response chunk', chunk);
    }

    const createdMessage = createMessage(role, llm, fullMsg);
    if (persona !== "titleGenerator") {
      if (!debateId) {
        throw new AppError({ statusCode: 403, message: "Debate id is required" });
      }
      DebateService.saveDebateMsg(userId, debateId, createdMessage);
    }
    console.log("created ai end msg from server", createdMessage);
  }
}
