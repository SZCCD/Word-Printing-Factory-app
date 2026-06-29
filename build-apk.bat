@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title WordMag APK Builder

echo.
echo   ==========================================
echo      WordMag ^(单词杂志社^) APK 构建工具
echo   ==========================================
echo.

REM ======== Step 1: 检查环境 ========
echo [1/5] 检查构建环境...
echo.

where java >nul 2>&1
if %errorlevel% neq 0 (
    echo   [X] 未找到 Java JDK
    echo   请安装 JDK 21+: https://adoptium.net/zh-CN/download/
    goto :end
)
for /f "tokens=3" %%v in ('java -version 2^>^&1 ^| findstr /i "version"') do set JAVA_VER=%%v
echo   [OK] Java %JAVA_VER%

REM 检测 Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo   [X] 未找到 Node.js
    goto :end
)
for /f "tokens=1 delims=v" %%v in ('node -v 2^>^&1') do set NODE_VER=%%v
echo   [OK] Node.js %NODE_VER%
echo.

REM ======== Step 2: 安装依赖 ========
echo [2/5] 安装项目依赖...
cd /d "%~dp0"
call npm install 2>nul
echo   [OK] 依赖就绪
echo.

REM ======== Step 3: 构建 Web ========
echo [3/5] 构建 Web 应用...
call npm run build
if %errorlevel% neq 0 (
    echo   [X] Web 构建失败
    goto :end
)
echo   [OK] Web 构建完成
echo.

REM ======== Step 4: Capacitor 同步 ========
echo [4/5] 同步到 Capacitor...
call npx cap sync
echo   [OK] 同步完成
echo.

REM ======== Step 5: 构建 APK ========
echo [5/5] 构建 APK ^(首次需要下载 Gradle 和 Android SDK，约 5-15 分钟^)...
echo.

REM 如果首次运行，Capacitor 会提示缺少 Android SDK
REM 可以手动设置 ANDROID_HOME 指向已有 SDK
if defined ANDROID_HOME (set "SDK_DIR=%ANDROID_HOME%") else (
    if exist "%LOCALAPPDATA%\Android\Sdk" (set "SDK_DIR=%LOCALAPPDATA%\Android\Sdk")
    if exist "C:\Android\Sdk" (set "SDK_DIR=C:\Android\Sdk")
)

if not defined SDK_DIR (
    echo   [!] 未检测到 Android SDK
    echo   将自动下载 Android SDK 命令行工具...
    
    set "SDK_DIR=%LOCALAPPDATA%\Android\Sdk"
    mkdir "!SDK_DIR!\cmdline-tools" 2>nul
    
    powershell -NoProfile -Command "try { Write-Host '  下载 cmdline-tools...'; Invoke-WebRequest -Uri 'https://dl.google.com/android/repository/commandlinetools-win-11076708_latest.zip' -OutFile '$env:TEMP\cmdline-tools.zip' -UseBasicParsing; Write-Host '  解压中...'; Expand-Archive -Path '$env:TEMP\cmdline-tools.zip' -DestinationPath '$env:TEMP\cmdline-extract' -Force; Move-Item -Path '$env:TEMP\cmdline-extract\cmdline-tools\*' -Destination '!SDK_DIR!\cmdline-tools\latest\' -Force; Remove-Item '$env:TEMP\cmdline-tools.zip','$env:TEMP\cmdline-extract' -Recurse -Force -ErrorAction SilentlyContinue; Write-Host '  [OK]'; } catch { Write-Host '  [FAIL] 无法下载，请手动安装 Android Studio: https://developer.android.com/studio'; exit 1 }"
    if !errorlevel! neq 0 goto :end
    
    REM 安装 SDK 组件
    echo   安装 SDK 组件...
    set "ANDROID_HOME=!SDK_DIR!"
    set "ANDROID_SDK_ROOT=!SDK_DIR!"
    call "!SDK_DIR!\cmdline-tools\latest\bin\sdkmanager.bat" --sdk_root="!SDK_DIR!" "platform-tools" "platforms;android-34" "build-tools;34.0.0"
)

set "ANDROID_HOME=!SDK_DIR!"
set "ANDROID_SDK_ROOT=!SDK_DIR!"

echo.
echo   开始 Gradle 构建...
echo.

cd android
call gradlew assembleDebug

if %errorlevel% equ 0 (
    echo.
    echo   ==========================================
    echo      APK 构建成功！
    echo   ==========================================
    echo.
    echo   文件位置: android\app\build\outputs\apk\debug\app-debug.apk
    echo.
    explorer "%~dp0android\app\build\outputs\apk\debug" 2>nul
) else (
    echo.
    echo   [X] 构建失败
    echo   常见原因:
    echo   - 需要安装 Android SDK: https://developer.android.com/studio
    echo   - 需要设置 ANDROID_HOME 环境变量
    echo   - Gradle 下载需要稳定网络
)

:end
cd /d "%~dp0"
echo.
echo 按任意键退出...
pause >nul
