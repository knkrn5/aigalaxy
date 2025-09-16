@echo off
REM Check if venv is activated
if not defined VIRTUAL_ENV (
    echo Activating virtual environment...
    call .venv\Scripts\activate
) else (
    echo Virtual environment already activated.
)

REM Now run your app
uvicorn src.main:app --port 9000 --reload
