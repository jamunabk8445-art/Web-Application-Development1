Angular frontend (v16) with Dashboard + Sidebar + Auth

Run steps:
1. cd frontend
2. npm install
3. npm start

Notes:
- Install Angular CLI globally if you want to use ng commands: npm i -g @angular/cli
- If you see builder errors, run: npm install --save-dev @angular-devkit/build-angular
- The app expects the backend at http://localhost:8000 (adjust src/environments/environment.ts if needed)
- Use Django superuser credentials to login at /login
