import logging
from openai import OpenAI
import os
import asyncio
from fastapi import Request

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


client = OpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=os.getenv("NVIDIA_API"),
)


class aichatservice:
    @staticmethod
    async def aichatManu(
        question: str, model: str, chat_history: list[dict[str, str]], request: Request
    ):
        if not question:
            raise ValueError("Question cannot be empty")

        messages = [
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
                    # print(chunk.choices[0].delta.content, end="")
                    yield f"data: {chunk.choices[0].delta.content}/n"

        except asyncio.CancelledError:
            logger.error("Stream cancelled by client")
            yield "data: [STREAM_CANCELLED]\n\n"
        except Exception as e:
            logger.error(f"Error occurred: {str(e)}")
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
    def aichatDirect(question: str, model: str, history: list[dict[str, str]]):
        if not question:
            raise ValueError("Question cannot be empty")

        # Other way of extraing role,content from history
        messages = [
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
