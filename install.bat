@echo off
echo Installing E-Commerce Full Stack Application...
echo.

echo Installing root dependencies...
npm install

echo.
echo Installing backend dependencies...
cd backend
npm install

echo.
echo Installing frontend dependencies...
cd ../frontend
npm install

echo.
echo Creating uploads directory...
cd ../backend
if not exist "uploads" mkdir uploads

echo.
echo Installation completed!
echo.
echo To start the application:
echo 1. Start MongoDB (make sure it's running on localhost:27017)
echo 2. Run: npm run dev
echo.
echo The application will be available at:
echo - Frontend: http://localhost:3000
echo - Backend: http://localhost:5000
echo.
pause
