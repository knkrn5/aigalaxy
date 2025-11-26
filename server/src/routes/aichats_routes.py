from fastapi import APIRouter, Body, HTTPException, Query, Request, Response
from fastapi.responses import StreamingResponse
from ..services.aichat_service import aichatservice
from openai import NotFoundError, RateLimitError, OpenAIError  # base, responses


router = APIRouter()


# @router.post("/aichat-res-manu")
# async def aichat(
#     request: Request,
#     question: str = Body(embed=True, min_length=1),
#     model: str = Body(embed=True, min_length=1),
#     chat_history: list[dict[str, str]] = Body(embed=True, default=[]),
#     persona: str = Body(embed=True, default="default"),
# ):
#     async def response_generator():
#         try:
#             async for chunk in aichatservice.aichatManu(
#                 question, model, chat_history, persona, request
#             ):
#                 yield chunk
#         except Exception as e:
#             # Log the error
#             print(f"Error in streaming response: {str(e)}")
#             # Send error message to client
#             yield f"data: [ERROR: {str(e)}]\n\n"

#     try:
#         return StreamingResponse(
#             response_generator(),
#             media_type="text/event-stream"
#         )
#     except Exception as e:
#         # Handle errors before streaming starts
#         print(f"Error initializing stream: {str(e)}")
#         raise HTTPException(
#             status_code=500,
#             detail=f"Failed to initialize chat stream: {str(e)}"
#         )


@router.post("/aidebate-res-manu")
async def aichat(
    request: Request,  # Add this parameter
    topic: str = Body(embed=True, min_length=1),
    model: str = Body(embed=True, min_length=1),
    chat_history: list[dict[str, str]] = Body(embed=True, default=[]),
    persona: str = Body(embed=True, default="default"),
):
    async def response_generator():
        async for chunk in aichatservice.ai_debate_manu(
            topic, model, chat_history, persona, request
        ):
            yield chunk

    return StreamingResponse(response_generator(), media_type="text/event-stream")


@router.get("/aichat-res-auto")
def aichat(
    question: str = Query(..., min_length=1), model: str = Query(..., min_length=1)
):
    return StreamingResponse(
        aichatservice.ai_chat_auto(question, model),
        media_type="text/event-stream",
    )


@router.post("/aichat-res-direct")
def aichat(
    question: str = Body(embed=True, min_length=1),
    model: str = Body(embed=True, min_length=1),
    history: list[dict[str, str]] = Body(embed=True, default=[]),
    persona: str = Body(embed=True, default="default"),
):
    try:
        res = aichatservice.ai_chat_direct(question, model, history, persona)
        return {"success": True, "data": res}
    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail={"success": False, "error": "validation_error", "message": str(exc)},
        )
    except NotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc))
    except RateLimitError as exc:
        raise HTTPException(status_code=429, detail="Rate limit exceeded")
    except OpenAIError as exc:
        # Any other OpenAI-specific API error (400/401/403/etc.)
        raise HTTPException(status_code=502, detail=str(exc))
    except Exception as exc:
        # Non-OpenAI unexpected error
        raise HTTPException(status_code=500, detail="Internal error") from exc
