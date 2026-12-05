# SkillTrail
A learning roadmap shown as a skill tree. Skills unlock when their prerequisite is finished, and the app always suggests what to learn next.

Stack: React (Vite) + Laravel (PHP) REST API + MySQL.

## 1. Backend
```bash
composer create-project laravel/laravel backend-app
cd backend-app
php artisan install:api          # creates routes/api.php
```
Create a MySQL database (e.g. `skilltrail`) and set it in `.env`:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=skilltrail
DB_USERNAME=root
DB_PASSWORD=
```
Copy the files from `backend/` into `backend-app/` (same paths; replace `routes/api.php`, or merge the two lines into it), then:
```bash
php artisan migrate
php artisan db:seed --class=SkillSeeder
php artisan serve                # http://127.0.0.1:8000
```

## 2. Frontend
```bash
cd frontend
npm install
npm run dev                      # http://localhost:5173 (proxies /api to Laravel)
```

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/skills | list skills |
| GET | /api/skills/next | suggested next skill |
| POST | /api/skills | add a skill |
| PATCH | /api/skills/{id} | update progress / notes |
| DELETE | /api/skills/{id} | remove |

## Ideas to extend
Auth with Sanctum, a real AI "next step" explainer (call an LLM from a Laravel controller), drag-to-reorder, a GitHub-style streak heatmap.
