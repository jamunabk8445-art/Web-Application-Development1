Angular frontend integrated with Django REST backend (uses real API)

How to run:
1. Ensure Node.js and npm are installed.
2. Install Angular CLI globally (recommended): npm i -g @angular/cli@20.3.4
3. cd <this-folder>
4. npm install
5. npm start
6. Open http://localhost:4200

Notes:
- The frontend assumes your Django backend runs at http://127.0.0.1:8000 and exposes:
  POST /api/token/        -> { username, password } returns { access, refresh }
  GET/POST/PUT/DELETE on /api/companies/, /api/departments/, /api/employees/
- Token is stored in localStorage under key 'access' and attached to requests by interceptor.
- If you see builder errors, run: npm install --save-dev @angular-devkit/build-angular
