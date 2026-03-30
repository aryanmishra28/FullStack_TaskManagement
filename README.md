# FullStack Task Management

A full-stack task management application with:
- Backend: ASP.NET Core Web API (.NET)
- Frontend: Angular

## Repository Structure

- `TaskManagement.sln` - solution file
- `TaskManagementSystem/` - ASP.NET Core API project
- `TaskManagementUI/` - Angular frontend project

## Prerequisites

- .NET SDK (matching the API target framework)
- Node.js and npm
- Angular CLI (optional, npm scripts are sufficient)

## Run Backend

From the repository root:

```powershell
dotnet run --project TaskManagementSystem
```

Default API base URL is expected at:

- `http://localhost:5000`

## Run Frontend

From the Angular project folder:

```powershell
cd TaskManagementUI
npm install
npm start
```

Then open:

- `http://localhost:4200`

## Build

Backend:

```powershell
dotnet build TaskManagement.sln
```

Frontend:

```powershell
cd TaskManagementUI
npm run build
```

## Notes

- Root `.gitignore` is configured for .NET (`bin/`, `obj/`) and Angular (`node_modules/`, `dist/`) artifacts.
- If API URL changes, update the frontend service configuration accordingly.
