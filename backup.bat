@echo off
REM Backup de proyecto Expo React Native
setlocal
set FECHA=%DATE:~10,4%-%DATE:~7,2%-%DATE:~4,2%_%TIME:~0,2%%TIME:~3,2%%TIME:~6,2%
set FECHA=%FECHA: =0%
set DEST=backup\backup_%FECHA%

REM Crear carpeta destino
mkdir "%DEST%"

REM Copiar archivos principales y carpetas importantes
xcopy App.js "%DEST%" /Y
xcopy app.json "%DEST%" /Y
xcopy babel.config.js "%DEST%" /Y
xcopy package.json "%DEST%" /Y
xcopy package-lock.json "%DEST%" /Y
xcopy README.md "%DEST%" /Y
xcopy /E /I /Y assets "%DEST%\assets"
xcopy /E /I /Y screens "%DEST%\screens"
xcopy /E /I /Y src "%DEST%\src"

REM Mensaje de éxito
@echo Backup completado en %DEST%
pause
