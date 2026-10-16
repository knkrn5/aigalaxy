import { AppError } from "../dtos/appError.js";
import { EnvConfig } from "./envConfigs.js";

type LlmProviders = "nvidia" | "or" | "hf" | "gh";

type ReasoningConfig =
  | {
      isSupported: true;
      responseField: "reasoning_content" | "reasoning";
      configKey?: string;
      configValue?: any;
    }
  | {
      isSupported: false;
      responseField?: never;
      configKey?: string;
      configValue?: any;
    };

export type LlmConfigType = {
  model: string;
  provider: LlmProviders;
  reasoning: ReasoningConfig;
  multimodal: boolean;
};

export type LlmConfigKeys = keyof LlmConfigType;

export type LlmProvidersAuthConfigsType = Record<LlmProviders, { apiKey: string; baseUrl: string }>;

export type fullLlmConfigType = LlmConfigType & LlmProvidersAuthConfigsType[keyof LlmProvidersAuthConfigsType];

export class LlmConfigs {
  private constructor() {}

  private static readonly llmProvidersAuthConfigs: LlmProvidersAuthConfigsType = {
    nvidia: {
      apiKey: EnvConfig.envs.NV_API_KEY,
      // baseUrl: "https://integrate.api.nvidia.com/v1",
      baseUrl: "https://nim.api.nvidia.com/v1",
    },
    or: {
      apiKey: EnvConfig.envs.OR_API_KEY,
      baseUrl: "https://openrouter.ai/api/v1",
    },
    hf: {
      apiKey: EnvConfig.envs.HF_API_KEY,
      baseUrl: "https://router.huggingface.co/v1",
    },
    gh: {
      apiKey: EnvConfig.envs.GH_API_KEY,
      baseUrl: "https://models.github.ai/inference",
    },
  };

  private static readonly llmConfigs: Record<string, LlmConfigType> = {


    "deepseek-ai/deepseek-v4.1-flash": {
      model: "deepseek-ai/deepseek-v4.1-flash",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
      // contextWindow: 4000,
    },
    "TobiasLogic/Qwen2.5-Coder-32B-abliterated": {
      model: "TobiasLogic/Qwen2.5-Coder-32B-abliterated",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
        configKey: "chat_template_kwargs",
        configValue: { enable_thinking: true },
      },
      multimodal: true,
      // contextWindow: 4000,
    },
    "nvidia/nemotron-3-ultra-550b-a55b": {
      model: "nvidia/nemotron-3-ultra-550b-a55b",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
        configKey: "chat_template_kwargs",
        configValue: { enable_thinking: true },
      },
      multimodal: false,
    },
    "meta/llama-3.3-70b-instruct": {
      model: "meta/llama-3.3-70b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "moonshotai/Kimi-K2.5:fastest": {
      model: "moonshotai/Kimi-K2.5:fastest",
      provider: "hf",
      reasoning: {
        //here the reasoning is automatic/adaptive (depends on question)
        isSupported: true,
        responseField: "reasoning_content",
      },
      multimodal: true,
    },
    "openai/gpt-oss-120b:fastest": {
      model: "openai/gpt-oss-120b:fastest",
      provider: "hf",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    "google/gemma-4-31B-it:preferred": {
      model: "google/gemma-4-31B-it:preferred",
      provider: "hf",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "stepfun/step-3.5-flash:free": {
      model: "stepfun/step-3.5-flash:free",
      provider: "or",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    "poolside/laguna-s-2.1:free": {
      model: "poolside/laguna-s-2.1:free",
      provider: "or",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "nvidia/nemotron-3-super-120b-a12b:free": {
      model: "nvidia/nemotron-3-super-120b-a12b:free",
      provider: "or",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
    "qwen/qwen2.5-coder-32b-instruct": {
      model: "qwen/qwen2.5-coder-32b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "moonshotai/kimi-k2-instruct-0905": {
      model: "moonshotai/kimi-k2-instruct-0905",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "bytedance/seed-oss-36b-instruct": {
      model: "bytedance/seed-oss-36b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
      },
      multimodal: false,
    },
    "meta/llama3-70b-instruct": {
      model: "meta/llama3-70b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "microsoft/phi-4-mini-instruct": {
      model: "microsoft/phi-4-mini-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
  };

  static getAllLlms(): string[] {
    return Object.keys(this.llmConfigs);
  }

  static getLlmConfig(llmName: string): LlmConfigType | false {
    console.log("llm name", llmName);
    const config = this.llmConfigs[llmName];
    if (!config) {
      return false;
    }
    return config;
  }

  static getLlmProviderAuthConfig(
    llmProvider: LlmProviders,
  ): LlmProvidersAuthConfigsType[keyof LlmProvidersAuthConfigsType] {
    return this.llmProvidersAuthConfigs[llmProvider];
  }

  static getFullLlmConfig(llmName: string): fullLlmConfigType {
    const modelConfig = this.getLlmConfig(llmName);
    if (!modelConfig) {
      throw new AppError({
        statusCode: 404,
        message: `Model configuration for ${llmName} not found`,
      });
    }

    const providerAuthConfig = this.getLlmProviderAuthConfig(modelConfig.provider);

    return {
      ...modelConfig,
      ...providerAuthConfig,
    };
  }
}

// ** reasoning configs */
//  "chat_template_kwargs": {"enable_thinking":True}, //incase of qwen/qwen3.5-122b-a10b
//content: '/think' // for imags

//other reasoning configs
// reasoning_budget: 16384, // for nvidia models
// reasoning_effort: "high", // for openrouter models
// response_format: "streaming", // for openrouter models

// reasoning property
//  const reasoning = chunk.choices[0]?.delta?.reasoning_content; // most common in nvidia models
//  const reasoning = chunk.choices[0]?.delta?.reasoning; // openrouter models
// const reasoning = chunk.choices?.[0]?.delta?.reasoning;  //hf models for gpt-oss
// const reasoning = chunk.choices?.[0]?.delta?.reasoning_content;  //hf models for kimi-k2.5

// ** img configs*/
//imgs not supported errror for different models providers
// No endpoints found that support image input //openrouter models output
// 400 messages[0].content must be a string //hf models output
// is not a multimodal model //  nvidia models output

// invalid img format error for different models providers
// 500 "cannot identify image file <_io.BytesIO object at 0x7fe4011ddf80> // nvidia models output for llama in other all format are working with png
//Failed to decode image 'data:image/png;base64,[object ...': cannot identify image file <_io.BytesIO object at 0x7ca83045b6f0>, supported images types are jpeg, png, ppm, gif, tiff and bmp // hf models output for kimi-k2.5
