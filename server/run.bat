@echo off
REM === Activate venv if not already activated ===
if not defined VIRTUAL_ENV (
    echo Activating virtual environment...
    call .venv\Scripts\activate
) else (
    echo Virtual environment already activated.
)

REM === Check if --host is passed as first argument ===
IF "%1"=="--host" (
    echo Running with LAN access...
    uvicorn src.main:app --host 0.0.0.0 --port 9000 --reload
) ELSE (
    echo Running on localhost only...
    uvicorn src.main:app --port 9000 --reload
)
