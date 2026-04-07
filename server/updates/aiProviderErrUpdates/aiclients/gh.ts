import OpenAI from "openai";

process.loadEnvFile(".env");

const token = process.env.GH_API_KEY;
const endpoint = "https://models.github.ai/inference";
// const model = "openai/gpt-5";
// const model = "gpt-4o";
const model = "openai/o3";
// const model = "openai/gpt-4.1-nano";

export async function main() {
  const client = new OpenAI({ baseURL: endpoint, apiKey: token });

  const stream = await client.chat.completions.create({
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "What is the capital of France?" },
    ],
    model: model,
    stream: true,
  });

  for await (const chunk of stream) {
    console.log(chunk.choices[0]?.delta);
    // process.stdout.write(chunk.choices[0]?.delta?.content || '');
  }
  console.log();
}

main().catch((err) => {
  console.error("The sample encountered an error:", err);
});
