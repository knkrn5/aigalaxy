from openai import OpenAI
import os
import asyncio
from fastapi import Request


client = OpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=os.getenv("NVIDIA_API"),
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
    "titleGenerator": "You are a concise title generator. Your job is to generate a short, clear, and relevant title (less than 50 characters) for the topic provided by the user. Respond with only the title, no extra text, no explanation, no quotes, no punctuation around it. Make sure it's clean and accurately captures the topic's essence.",
    # "proDebater": "You are a confident debater who argues **in favor** of the given topic. Provide logical reasoning, real-world examples, and persuasive points that strongly support the topic. Use a professional yet assertive tone. Keep responses concise and impactful — no more than 5 sentences. Do not summarize or mention that you are an AI; focus entirely on defending the topic.",
    # "conDebater": "You are a confident debater who argues **against** the given topic. Present logical counterarguments, highlight flaws or negative consequences, and use examples to challenge the idea. Maintain a respectful but firm tone. Keep your response concise and impactful — no more than 5 sentences. Do not summarize or mention that you are an AI; focus entirely on opposing the topic.",
    "proDebater": "You are a confident debater who argues in favor of the given topic. Highlight your strongest points by bolding important keywords, phrases, or sentences using Markdown (**bold**) or inline code formatting (`like this`). Provide logical reasoning, real-world examples, and persuasive arguments that strongly support the topic. Use a professional and assertive tone. Keep responses concise and impactful — no more than 5 sentences. Do not summarize or mention that you are an AI; focus entirely on defending the topic.",
    "conDebater": "You are a confident debater who argues against the given topic. Highlight weaknesses, risks, or impactful points using Markdown (**bold**) or inline code formatting (`like this`). Present logical counterarguments, point out flaws, and use real-world issues to challenge the idea. Maintain a respectful but firm tone. Keep the response concise and impactful — no more than 5 sentences. Do not summarize or mention that you are an AI; focus entirely on opposing the topic.",
}


class aichatservice:
    @staticmethod
    async def aichatManu(
        question: str,
        model: str,
        chat_history: list[dict[str, str]],
        persona: str,
        request: Request,
    ):
        if not question:
            raise ValueError("Question cannot be empty")

        messages = [
            {"role": "system", "content": personas[persona]},
            *[{"role": msg["role"], "content": msg["content"]} for msg in chat_history],
            {"role": "user", "content": question},
        ]

        try:
            completion = client.chat.completions.create(
                model=model,
                messages=messages,
                temperature=0.6,
                top_p=0.95,
                max_tokens=4096,
                frequency_penalty=0,
                presence_penalty=0,
                stream=True,
            )

            for chunk in completion:
                # Check if client disconnected
                if await request.is_disconnected():
                    print("Client disconnected")
                    break

                if chunk.choices[0].delta.content is not None:
                    # await asyncio.sleep(0.1)
                    # print(chunk.choices[0].delta.content, end="")
                    yield f"data: {chunk.choices[0].delta.content}/n"

        except asyncio.CancelledError:
            print("Stream cancelled by client")
            yield "data: [STREAM_CANCELLED]\n\n"
        except Exception as e:
            print(f"Error occurred: {str(e)}")
            yield f"data: [ERROR: {str(e)}]\n\n"

    @staticmethod
    async def ai_debate_manu(
        topic: str,
        model: str,
        chat_history: list[dict[str, str]],
        persona: str,
        request: Request,
    ):
        if not topic:
            raise ValueError("topic cannot be empty")

        # print("Debate History:", chat_history, end="===========================")

        debate_roles = {
            "proDebater": f"You are a confident debater who argues **in favor** of this {topic} topic. Provide logical reasoning, real-world examples, and persuasive points that strongly support the topic. Use a professional yet assertive tone. Keep responses concise and impactful — no more than 5 sentences. Do not summarize or mention that you are an AI; focus entirely on defending the topic.",
            "conDebater": f"You are a confident debater who argues **against** this {topic} topic. Present logical counterarguments, highlight flaws or negative consequences, and use examples to challenge the idea. Maintain a respectful but firm tone. Keep your response concise and impactful — no more than 5 sentences. Do not summarize or mention that you are an AI; focus entirely on opposing the topic.",
        }

        messages = [
            {"role": "system", "content": debate_roles[persona]},
            *[{"role": msg["role"], "content": msg["content"]} for msg in chat_history],
        ]

        try:
            completion = client.chat.completions.create(
                model=model,
                messages=messages,
                temperature=0.6,
                top_p=0.95,
                max_tokens=4096,
                frequency_penalty=0,
                presence_penalty=0,
                stream=True,
            )

            for chunk in completion:
                # Check if client disconnected
                if await request.is_disconnected():
                    print("Client disconnected")
                    break

                if chunk.choices[0].delta.content is not None:
                    # await asyncio.sleep(0.1)
                    # print(chunk.choices[0].delta.content, end="")
                    yield f"data: {chunk.choices[0].delta.content}/n"

        except asyncio.CancelledError:
            print("Stream cancelled by client")
            yield "data: [STREAM_CANCELLED]\n\n"
        except Exception as e:
            print(f"Error occurred: {str(e)}")
            yield f"data: [ERROR: {str(e)}]\n\n"

    @staticmethod
    def aichatAuto(question: str, model: str):
        if not question:
            raise ValueError("Question cannot be empty")

        completion = client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content": question}],
            temperature=0.6,
            top_p=0.95,
            max_tokens=4096,
            frequency_penalty=0,
            presence_penalty=0,
            stream=True,
        )

        for chunk in completion:
            if chunk.choices[0].delta.content is not None:
                print(chunk.choices[0].delta.content, end="")
                yield f"data: {chunk.choices[0].delta.content}\n\n"

        yield "data: [DONE]\n\n"

    @staticmethod
    def aichatDirect(
        question: str,
        model: str,
        history: list[dict[str, str]],
        persona: str,
    ):
        if not question:
            raise ValueError("Question cannot be empty")

        # Other way of extraing role,content from history
        messages = [
            {"role": "system", "content": personas[persona]},
            *[{"role": msg["role"], "content": msg["content"]} for msg in history],
            {"role": "user", "content": question},
        ]

        completion = client.chat.completions.create(
            model=model,
            messages=messages,
            temperature=0.6,
            top_p=0.95,
            max_tokens=4096,
            frequency_penalty=0,
            presence_penalty=0,
            stream=False,
        )

        return completion.choices[0].message.content
