@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ============================================
echo   Render Dashboard
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js belum terinstall di komputer ini.
  echo Download dan install dulu dari https://nodejs.org lalu jalankan ulang file ini.
  echo.
  pause
  exit /b 1
)

if not exist "dashboard.mjs" (
  echo [ERROR] File dashboard.mjs tidak ditemukan di folder ini.
  echo Pastikan file .bat ini ada di folder yang sama dengan dashboard.mjs.
  echo.
  pause
  exit /b 1
)

echo Menjalankan server lokal di jendela baru...
echo (Jendela server JANGAN ditutup selama proses render berlangsung)
echo.
start "Render Dashboard - Server (jangan ditutup)" cmd /k node dashboard.mjs

echo Menunggu server siap...
timeout /t 2 /nobreak >nul

echo Membuka dashboard di browser...
start "" http://localhost:4848

echo.
echo Selesai. Dashboard sudah terbuka di browser default kamu.
echo Jendela ini boleh ditutup kapan saja - server tetap jalan di jendela satunya.
echo.
pause >nul
