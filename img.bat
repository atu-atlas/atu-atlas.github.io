@echo off
setlocal enabledelayedexpansion

:: Ruta de la carpeta de imágenes
set "TARGET_DIR=assets\images"

:: Verificar si la carpeta existe
if not exist "%TARGET_DIR%" (
    echo Error: No se encuentra la carpeta "%TARGET_DIR%".
    pause
    exit /b 1
)

echo Iniciando conversion de imagenes en "%TARGET_DIR%"...
echo.

:: Recorrer todos los archivos del directorio de forma recursiva (/r)
for /r "%TARGET_DIR%" %%F in (*) do (
    set "EXT=%%~xF"
    set "NAME=%%~nF"
    set "DIR=%%~dpF"
    set "FULLPATH=%%~fF"

    :: 1. Si es .png -> convertir a .webp (ignora mayúsculas/minúsculas con /i)
    if /i "!EXT!"==".png" (
        echo [PNG -^> WEBP] "%%~nxF"
        magick "!FULLPATH!" "!DIR!!NAME!.webp"
        
        :: Si la conversión fue exitosa, borra el .png original
        if !errorlevel! equ 0 (
            del "!FULLPATH!"
        ) else (
            echo   [ERROR] No se pudo convertir "%%~nxF"
        )
    )

    :: 2. Si es .jpg -> verificar si pertenece a "key-art" -> convertir a .avif
    if /i "!EXT!"==".jpg" (
        :: Comprueba si el nombre del archivo O la ruta de su carpeta contiene "key-art"
        echo "!FULLPATH!" | findstr /i "key-art" >nul
        if !errorlevel! equ 0 (
            echo [JPG key-art -^> AVIF] "%%~nxF"
            magick "!FULLPATH!" "!DIR!!NAME!.avif"
            
            :: Si la conversión fue exitosa, borra el .jpg original
            if !errorlevel! equ 0 (
                del "!FULLPATH!"
            ) else (
                echo   [ERROR] No se pudo convertir "%%~nxF"
            )
        ) else (
            echo [IGNORADO JPG] "%%~nxF" ^(no es key-art^)
        )
    )
)

echo.
echo Proceso finalizado.
pause