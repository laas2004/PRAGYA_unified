@echo off
echo Starting Unified UI...
start cmd /k "cd /d C:\Users\laasy\OneDrive\Desktop\combine2\UnifiedLawRAG && echo Unified UI on port 3000... && npm start"
timeout /t 3

echo Starting HR Law UI (Streamlit)...
start cmd /k "cd /d C:\Users\laasy\OneDrive\Desktop\combine2\UnifiedLawRAG\mix1 && echo HR Law UI on port 8501... && streamlit run ui.py"
timeout /t 5

echo Starting Citizen Law Backend...
start cmd /k "cd /d C:\Users\laasy\OneDrive\Desktop\combine2\UnifiedLawRAG\Citizen_Law_Rag\retrieval && echo Citizen Law Backend on port 5002... && python app.py"
timeout /t 3

echo Starting Citizen Law Frontend...
start cmd /k "cd /d C:\Users\laasy\OneDrive\Desktop\combine2\UnifiedLawRAG\Citizen_Law_Rag\front\app && echo Citizen Law Frontend on port 3001... && npm run dev"
timeout /t 3

echo Starting Company Law Backend...
start cmd /k "cd /d C:\Users\laasy\OneDrive\Desktop\combine2\UnifiedLawRAG\Pragya_companyLaw\companies_act_2013 && echo Company Law Backend on port 5003... && python app_faiss.py"
timeout /t 3

echo Starting Company Law Frontend...
start cmd /k "cd /d C:\Users\laasy\OneDrive\Desktop\combine2\UnifiedLawRAG\Pragya_companyLaw\app && echo Company Law Frontend on port 3002... && npm run dev"

echo.
echo ========================================
echo All systems started!
echo ========================================
echo HR Law UI:       http://localhost:8501
echo Citizen Law UI:  http://localhost:3001
echo Company Law UI:  http://localhost:3002
echo Unified UI:      http://localhost:3000
echo ========================================