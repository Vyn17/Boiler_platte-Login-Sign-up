# Fullstack App - React + Laravel

Boilerplate project fullstack dengan React TypeScript untuk frontend dan Laravel untuk backend.

## 🚀 Fitur

### Frontend (React + TypeScript)
- ⚡ Vite + React 18 + TypeScript
- 🎨 Tailwind CSS untuk styling
- 🛣️ React Router untuk routing
- 📝 React Hook Form + Zod untuk form & validasi
- 🌐 Axios dengan interceptor untuk API calls
- 🔐 Context API untuk state management
- 🔑 Social login (Google & Facebook)
- 🛡️ Protected routes

### Backend (Laravel 11)
- 🔐 Laravel Sanctum untuk authentication
- 🌐 Laravel Socialite untuk social login
- 📊 SQLite database (default)
- 🔒 CORS configuration
- 🛡️ API middleware protection

## 📁 Struktur Project

```
fullstack-app/
├── frontend/          # React TypeScript app
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── lib/
│   │   └── pages/
│   └── package.json
├── backend/           # Laravel API
│   ├── app/
│   ├── routes/
│   └── database/
└── docker-compose.yml # Optional Docker setup
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- PHP 8.2+
- Composer
- SQLite (atau MySQL jika menggunakan Docker)

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend akan berjalan di: http://localhost:5173

### Backend Setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend akan berjalan di: http://localhost:8000

### Environment Configuration

#### Frontend (.env)
```
VITE_API_URL=http://localhost:8000/api
```

#### Backend (.env)
```
# OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/auth/callback/google

FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret
FACEBOOK_REDIRECT_URI=http://localhost:8000/api/auth/callback/facebook

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Sanctum
SANCTUM_STATEFUL_DOMAINS=localhost:5173
```

## 🐳 Docker Setup (Optional)

```bash
docker-compose up -d
```

Services:
- MySQL: localhost:3306
- Nginx: localhost:8000
- PHP-FPM: Internal

## 📚 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout (protected)
- `GET /api/me` - Get user info (protected)

### Social Authentication
- `GET /api/auth/redirect/{provider}` - Redirect to OAuth provider
- `GET /api/auth/callback/{provider}` - Handle OAuth callback

## 🎯 Frontend Routes

- `/login` - Login page
- `/signup` - Registration page
- `/forgot-password` - Forgot password page
- `/dashboard` - Dashboard (protected route)

## 🔧 Development

### Frontend Commands
```bash
npm run dev          # Development server
npm run build        # Production build
npm run lint         # ESLint check
npm run format       # Prettier format
```

### Backend Commands
```bash
php artisan serve    # Development server
php artisan migrate  # Run migrations
php artisan tinker   # Laravel REPL
```

## 🔐 OAuth Setup

### Google OAuth
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih existing project
3. Enable Google+ API
4. Buat OAuth 2.0 credentials
5. Set authorized redirect URI: `http://localhost:8000/api/auth/callback/google`

### Facebook OAuth
1. Buka [Facebook Developers](https://developers.facebook.com/)
2. Buat app baru
3. Setup Facebook Login product
4. Set valid OAuth redirect URI: `http://localhost:8000/api/auth/callback/facebook`

## 📝 License

MIT License