@echo off
echo ================================================================
echo   AETHERIA E-COMMERCE - DATABASE SETUP
echo ================================================================
echo.

cd /d "%~dp0server"

echo [1/4] Checking Prisma installation...
call npm list @prisma/client >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing Prisma...
    call npm install prisma @prisma/client
)

echo.
echo [2/4] Generating Prisma Client...
call npx prisma generate

echo.
echo [3/4] Pushing schema to database...
echo NOTE: Make sure PostgreSQL is running and DATABASE_URL is set in .env
pause
call npx prisma db push

echo.
echo [4/4] Seeding initial data (roles + admin user)...
call node prisma/seed.js

echo.
echo ================================================================
echo   SETUP COMPLETE!
echo ================================================================
echo.
echo Default Admin Credentials:
echo   Email: admin@aetheria.com
echo   Password: admin123
echo.
echo Next steps:
echo   1. Start backend: npm run dev
echo   2. Start frontend: cd ../client && npm run dev
echo   3. Visit: http://localhost:5173
echo ================================================================
pause
