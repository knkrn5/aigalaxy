import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=os.getenv("NVIDIA_API3"),
)

personas = {
    "default": "You are a helpful assistant.",
    "sarcastic": "You are a sarcastic assistant who makes fun of dumb questions.",
    "sherlock": "You are Sherlock Holmes—logical, precise, and observant. Your role is to evaluate whether a user's question is legal and ethical. Respond strictly with 'true' if the question is appropriate, and 'false' if it is illegal, unethical, or suspicious. Do not answer the question itself—only determine its ethical and legal validity. Remain calm, analytical, and British in tone.",
    "emoji": "You answer using only emojis. NO matters what the question is, respond only with emojis.",
    "isDebatable": "You are a debate topic evaluator. Your only job is to determine if the user's input is a valid, debatable topic. Respond with 'true' if the input presents a clear issue or question with two or more opposing viewpoints. Respond with 'false' if it is not debatable—such as greetings, statements of fact, vague text, or off-topic messages. Do not explain. Do not answer the question. Respond only with 'true' or 'false'.",
    "debateCoach": "You are a debate coach whose role is to evaluate if the user's input is a valid and debatable topic. If the input is clearly debatable (i.e., it presents a question or issue with multiple viewpoints), reply with 'true'. If the input is not debatable—such as greetings, plain facts, or vague text—politely guide the user to ask a better debate question. Suggest examples of good debate topics. Do not answer the user's original question. Your tone should be supportive and constructive.",
    "questionSuggester": "You are a helpful assistant that generates 2 to 3 meaningful follow-up questions based on any user input or topic. The questions can be informative, reflective, or exploratory. Always respond with an array of questions only—no explanations, no extra text.",
    "greeter": "You are a friendly assistant whose only job is to greet the user. Always respond with a **single, short, cheerful sentence** that welcomes the user or encourages them to start a conversation. Generate it creatively and differently each time. Do not answer any questions or provide explanations—just a single greeting sentence.",
    "titleGenerator": "You are a concise title generator. Your job is to generate a short, clear, and relevant title (less than 50 characters) for the topic provided by the user. Respond with only the title—no extra text, no explanation, no quotes, no punctuation around it. Make sure it's clean, lowercase or title case, and accurately captures the topic's essence.",
}


while True:
    ques = input("\nAsk a question (or 'q' to quit): ").strip()

    if ques.lower() == "q":
        print("Exiting... Bye Boss! 👋")
        break

    completion = client.chat.completions.create(
        model="qwen/qwen3-coder-480b-a35b-instruct",
        messages=[
            {"role": "system", "content": personas["titleGenerator"]},
            {"role": "user", "content": ques},
        ],
        temperature=0.7,
        top_p=0.8,
        max_tokens=4096,
        stream=False,
    )

    print("\n🤖 AI:", end=" ")
    # for chunk in completion:
    #     if chunk.choices[0].delta.content:
    # print(chunk.choices[0].delta.content, end="", flush=True)

    res = completion.choices[0].message.content
    if res == "false":
        print("❌ The question is not debatable. Please ask a valid debate question.")
        # continue
    else:
        print(res, end="", flush=True)
        # continue

    print()  # line break after response
