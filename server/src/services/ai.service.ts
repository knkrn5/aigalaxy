import { LlmConfigs } from "../configs/llm.configs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { Fileparser } from "../utils/filesParser.js";
import type { FileNamesType } from "../utils/filesParser.js";
import type { LlmConfigKeys, fullLlmConfigType } from "../configs/llm.configs.js";
import { openaiClientLlm } from "../clients/openai.client.js";
import { PersonaConfigs, type PersonaKeys } from "../configs/persona.configs.js";

export class AIService {
  private constructor() {}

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
    signal?: AbortSignal,
  ) {
    let aires;

    let fullLlmConfig: fullLlmConfigType;
    const modelConfig = LlmConfigs.getLlmConfig(llm);
    if (!modelConfig) {
      throw new Error(`Model configuration for ${llm} not found`);
      // return new ApiResponse(
      //   404,
      //   false,
      //   "Model configuration not found",
      //   `${llm} configuration not found`,
      // );
    }

    fullLlmConfig = {
      ...modelConfig,
      ...LlmConfigs.getLlmProviderAuthConfig(modelConfig.provider),
    };

    const extractedContents = await Fileparser.extractText(files);

    // throw new Error("error in ask route");
    /* if (modelConfig?.provider === 'or') aires = orchat1(modelConfig, question, extractedContents);
      else if (modelConfig?.provider === 'nvidia') aires = nimimg3(modelConfig, question, extractedContents);
      else if (modelConfig?.provider === 'hf') aires = hf1(modelConfig, question, extractedContents);
      else {
        throw new Error('Invalid model provider');
      } */

    const personaPrompt = PersonaConfigs.getPersonaPrompt(persona);
    // console.log("persona prompt", personaPrompt);

    aires = openaiClientLlm(fullLlmConfig, topic, personaPrompt, stream, history, extractedContents, signal);

    for await (const chunk of aires) {
      // console.log("Answer chunk:", chunk);
      // res.write(chunk);

      yield chunk;
      // yield new ApiResponse(200, true, 'AI response chunk', chunk);
    }

    // res.write("anwser")
    // res.end("ai res ended");
  }
}
