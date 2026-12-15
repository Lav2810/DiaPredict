@echo off
setlocal EnableDelayedExpansion

set "OUTPUT=project_structure.txt"

echo Generating Diapredict project structure...

(
echo DIAPREDICT PROJECT STRUCTURE
echo =============================
echo.
echo Project Root: %CD%
echo.
echo Excluded folders:
echo - node_modules
echo - .git
echo - venv
echo - .venv
echo - __pycache__
echo - dist
echo - build
echo - coverage
echo.

call :tree "%CD%" 0

echo.
echo =============================
echo IMPORTANT FILES
echo =============================
echo.

echo --- Python ---
for /r %%F in (*.py) do echo %%F

echo.
echo --- JavaScript ---
for /r %%F in (*.js) do echo %%F

echo.
echo --- TypeScript ---
for /r %%F in (*.ts) do echo %%F

echo.
echo --- HTML ---
for /r %%F in (*.html) do echo %%F

echo.
echo --- CSS ---
for /r %%F in (*.css) do echo %%F

echo.
echo --- JSON ---
for /r %%F in (*.json) do echo %%F

echo.
echo --- SQL ---
for /r %%F in (*.sql) do echo %%F

echo.
echo --- Markdown ---
for /r %%F in (*.md) do echo %%F

) > "%OUTPUT%"

echo.
echo ========================================
echo Done!
echo ========================================
echo.
echo Created: %OUTPUT%
echo.
pause
exit /b


:tree
set "CURRENT=%~1"
set "LEVEL=%~2"

for /d %%D in ("%CURRENT%\*") do (
    set "NAME=%%~nxD"

    if /I not "!NAME!"=="node_modules" if /I not "!NAME!"==".git" if /I not "!NAME!"=="venv" if /I not "!NAME!"==".venv" if /I not "!NAME!"=="__pycache__" if /I not "!NAME!"=="dist" if /I not "!NAME!"=="build" if /I not "!NAME!"=="coverage" (
        
        set "INDENT="
        for /L %%I in (1,1,%LEVEL%) do set "INDENT=!INDENT!    "

        echo !INDENT![FOLDER] !NAME!
        call :tree "%%D" %%A
    )
)

for %%F in ("%CURRENT%\*") do (
    if not exist "%%F\" (
        set "INDENT="
        for /L %%I in (1,1,%LEVEL%) do set "INDENT=!INDENT!    "
        echo !INDENT!%%~nxF
    )
)

exit /b