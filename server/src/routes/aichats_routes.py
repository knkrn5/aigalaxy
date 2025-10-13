from fastapi import APIRouter, Body, Query, Request, Response
from fastapi.responses import StreamingResponse
from ..services.aichat_service import aichatservice


router = APIRouter()


@router.post("/aichat-res-manu")
async def aichat(
    request: Request,  # Add this parameter
    question: str = Body(embed=True, min_length=1),
    model: str = Body(embed=True, min_length=1),
    chat_history: list[dict[str, str]] = Body(embed=True, default=[]),
    persona: str = Body(embed=True, default="default"),
):
    async def response_generator():
        async for chunk in aichatservice.aichatManu(
            question, model, chat_history, persona, request
        ):
            yield chunk

    return StreamingResponse(response_generator(), media_type="text/event-stream")


@router.get("/aichat-res-auto")
def aichat(
    question: str = Query(..., min_length=1), model: str = Query(..., min_length=1)
):
    return StreamingResponse(
        aichatservice.aichatAuto(question, model),
        media_type="text/event-stream",
    )


@router.post("/aichat-res-direct")
def aichat(
    question: str = Body(embed=True, min_length=1),
    model: str = Body(embed=True, min_length=1),
    history: list[dict[str, str]] = Body(embed=True, default=[]),
    persona: str = Body(embed=True, default="default")  
):
    res = aichatservice.aichatDirect(question, model, history, persona)

    return Response(res, media_type="application/json")
