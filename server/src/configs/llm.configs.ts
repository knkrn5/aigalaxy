import { EnvConfig } from "./env.config.js";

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
      baseUrl: "https://integrate.api.nvidia.com/v1",
      // baseUrl: "https://nim.api.nvidia.com/v1",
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
    //Input tokens + Output tokens ≤ Model context limit
    //other models
    // qwen/qwen3.5-397b-a17b
    //Qwen/Qwen3.5-35B-A3B:fastest
    //Qwen/Qwen3.5-122B-A10B:fastest
    //deepseek-ai/DeepSeek-R1:fastest

    gemma: {
      model: "google/gemma-3n-e4b-it",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
      // contextWindow: 4000,
    },
    gemma4: {
      model: "google/gemma-4-31b-it",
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
    mistral: {
      model: "mistralai/mistral-small-4-119b-2603",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
    glm5: {
      model: "z-ai/glm5",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
        configKey: "chat_template_kwargs",
        configValue: { enable_thinking: true },
      },
      multimodal: false,
    },
    deepseek: {
      model: "deepseek-ai/deepseek-v3.1",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
        configKey: "chat_template_kwargs",
        configValue: { thinking: true },
      },
      multimodal: false,
    },
    llama: {
      model: "meta/llama-3.3-70b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    llama2: {
      model: "meta/llama-4-maverick-17b-128e-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
    nemotron: {
      model: "nvidia/nemotron-nano-12b-v2-vl",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
    qwen: {
      model: "qwen/qwen3.5-122b-a10b",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
        configKey: "chat_template_kwargs",
        configValue: { enable_thinking: true },
      },
      multimodal: true,
    },
    "Kimi-K2.5": {
      model: "moonshotai/Kimi-K2.5:fastest",
      provider: "hf",
      reasoning: {
        //here the reasoning is automatic/adaptive (depends on question)
        isSupported: true,
        responseField: "reasoning_content",
      },
      multimodal: true,
    },
    "gpt-oss-120b": {
      model: "openai/gpt-oss-120b:fastest",
      provider: "hf",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    "qwen-coder-inst2": {
      // model: "Qwen/Qwen3-Coder-30B-A3B-Instruct:fastest",
      model: "Qwen/Qwen2.5-Coder-32B-Instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    gemma2: {
      // Openrouter highly limited for large data inputs specially imgs
      model: "google/gemma-3-12b-it:free",
      provider: "or",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
    stepfun: {
      model: "stepfun/step-3.5-flash:free",
      provider: "or",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    "gpt-oss-20b": {
      model: "openai/gpt-oss-20b:free",
      provider: "or",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    trinity: {
      model: "arcee-ai/trinity-mini:free",
      provider: "or",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    venice: {
      //not working
      model: "cognitivecomputations/dolphin-mistral-24b-venice-edition:free",
      provider: "or",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    hermes: {
      //not working
      model: "nousresearch/hermes-3-llama-3.1-405b:free",
      provider: "or",
      reasoning: {
        isSupported: true,
        responseField: "reasoning",
      },
      multimodal: false,
    },
    "qwen-inst": {
      model: "qwen/qwen2.5-coder-32b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "qwen-coder-inst": {
      model: "qwen/qwen3-coder-480b-a35b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
        configKey: "chat_template_kwargs",
        configValue: { enable_thinking: true },
      },
      multimodal: false,
    },
    "kimi-k2-inst": {
      model: "moonshotai/kimi-k2-instruct-0905",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "seed-oss-inst": {
      model: "bytedance/seed-oss-36b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: true,
        responseField: "reasoning_content",
      },
      multimodal: false,
    },
    "llama-inst": {
      model: "meta/llama3-70b-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: false,
    },
    "phi-inst": {
      model: "microsoft/phi-4-mini-instruct",
      provider: "nvidia",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
    },
    o3: {
      model: "openai/o3",
      provider: "gh",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
      // contextWindow: 4000,
    },
    "o4-mini": {
      model: "openai/o4-mini",
      provider: "gh",
      reasoning: {
        isSupported: false,
      },
      multimodal: true,
      // contextWindow: 4000,
    },
  };

  static getAllLlms(): string[] {
    return Object.keys(this.llmConfigs);
  }

  static getLlmConfig(llmName: string): LlmConfigType | false {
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
