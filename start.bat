@echo off
TITLE DiaPredict - Startup Script

echo ============================================================
echo   DiaPredict: Diabetes Health ^& Risk Assessment Application
echo ============================================================
echo.

:: ------------------------------------------------------------
:: 1. Verify Python
:: ------------------------------------------------------------
echo [INFO] Checking Python installation...

SET "PY_CMD="

python --version >nul 2>&1
IF %ERRORLEVEL% EQU 0 (
    SET "PY_CMD=python"
) ELSE (
    py --version >nul 2>&1
    IF %ERRORLEVEL% EQU 0 (
        SET "PY_CMD=py"
    ) ELSE (
        python3 --version >nul 2>&1
        IF %ERRORLEVEL% EQU 0 (
            SET "PY_CMD=python3"
        ) ELSE (
            echo [ERROR] Python is not installed or not available in PATH.
            echo Please install Python 3.9 or newer.
            echo.
            pause
            exit /b 1
        )
    )
)

echo [OK] Python is available [%PY_CMD%].
echo.

:: ------------------------------------------------------------
:: 2. Verify Node.js / npm
:: ------------------------------------------------------------
echo [INFO] Checking Node.js / npm installation...

where npm >nul 2>&1

IF %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js / npm is not available in PATH.
    echo Please install Node.js 18 or newer.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js / npm is available.
echo.

:: ------------------------------------------------------------
:: 3. Start Backend
:: ------------------------------------------------------------
echo ------------------------------------------------------------
echo Setting up ^& Starting Backend - FastAPI...
echo ------------------------------------------------------------

cd /d "%~dp0backend"

IF NOT EXIST "%~dp0backend" (
    echo [ERROR] Backend directory was not found.
    pause
    exit /b 1
)

:: Create virtual environment if necessary
IF NOT EXIST "venv" (
    echo [INFO] Creating Python virtual environment...
    %PY_CMD% -m venv venv

    IF %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to create Python virtual environment.
        pause
        exit /b 1
    )

    echo [OK] Virtual environment created.
)

:: Verify activation script
IF NOT EXIST "venv\Scripts\activate.bat" (
    echo [ERROR] Virtual environment activation script not found.
    pause
    exit /b 1
)

:: Activate environment
call "venv\Scripts\activate.bat"

echo [INFO] Checking backend dependencies...

python -c "import fastapi, uvicorn, sklearn, xgboost, reportlab" >nul 2>&1

IF %ERRORLEVEL% NEQ 0 (
    echo [INFO] Installing backend dependencies...
    pip install -r requirements.txt

    IF %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install backend dependencies.
        pause
        exit /b 1
    )

    echo [OK] Backend dependencies installed.
) ELSE (
    echo [OK] Backend dependencies are already installed.
)

echo.
echo [INFO] Launching FastAPI Backend...
echo.

start "DiaPredict Backend - FastAPI" /D "%~dp0backend" cmd /k "call venv\Scripts\activate.bat && uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

:: ------------------------------------------------------------
:: 4. Start Frontend
:: ------------------------------------------------------------
echo.
echo ------------------------------------------------------------
echo Setting up ^& Starting Frontend - Vite + React...
echo ------------------------------------------------------------

cd /d "%~dp0frontend"

IF NOT EXIST "%~dp0frontend" (
    echo [ERROR] Frontend directory was not found.
    pause
    exit /b 1
)

:: Install frontend dependencies if needed
IF NOT EXIST "node_modules" (
    echo [INFO] Installing frontend dependencies...
    call npm install --no-audit --no-fund

    IF %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install frontend dependencies.
        pause
        exit /b 1
    )

    echo [OK] Frontend dependencies installed.
) ELSE (
    echo [OK] Frontend dependencies are already installed.
)

echo.
echo [INFO] Launching Vite Frontend...
echo.

start "DiaPredict Frontend - Vite React" /D "%~dp0frontend" cmd /k "npm run dev"

:: ------------------------------------------------------------
:: 5. Finished
:: ------------------------------------------------------------
echo.
echo ============================================================
echo   DiaPredict Application Started
echo ============================================================
echo.
echo   Frontend:
echo   http://localhost:5173
echo.
echo   Backend:
echo   http://127.0.0.1:8000
echo.
echo   API Documentation:
echo   http://127.0.0.1:8000/docs
echo.
echo ============================================================
echo.
echo Both services are running in separate windows.
echo This startup window will close in 5 seconds.

timeout /t 5 >nul

exit /b 0