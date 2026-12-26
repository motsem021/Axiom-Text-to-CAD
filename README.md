# Axiom | Text to CAD

Axiom is a graduation project exploring how to turn a written apartment brief into an editable DXF floor plan.

> “Design a 15 × 11 metre apartment for five people, with three bedrooms, two bathrooms and a balcony.”

**What runs today**  
This repository contains a 3D landing page, account registration and sign-in. The API stores accounts in SQL Server and issues signed JWTs. The text-to-floor-plan model, drawing preview and DXF export are project goals. They are outside this checkout.

## Architecture

```mermaid
flowchart TD
    A["React 18 · Vite · Three.js"] -->|Register or sign in| B["ASP.NET Core 10 API"]
    B --> C["ASP.NET Core Identity"]
    C -->|EF Core| D[("SQL Server 2022")]
    B -->|After password verification| E["TokenService"]
    E -->|Signed JWT| A
```

## Run locally

Use Docker Desktop with Linux containers and Compose v2. The local stack needs ports 3000, 8080 and 1433. Use the Compose file at the **repository root**.

### 1. Clone

```sh
git clone https://github.com/motsem021/Axiom-Text-to-CAD.git
cd Axiom-Text-to-CAD
```

### 2. Create a local environment file

For a new database, run this from the repository root in **PowerShell**. It creates a local `.env` from the template and generates separate random values for SQL Server and JWT signing.

```powershell
if (Test-Path .env) { throw "Keep your existing .env and review it before continuing." }
function New-AxiomValue {
    $bytes = New-Object byte[] 48
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    [Convert]::ToBase64String($bytes)
}
$template = Get-Content .env.example -ErrorAction Stop
$template | ForEach-Object {
    if ($_ -eq 'SA_PASSWORD=') { 'SA_PASSWORD=Ax1!' + (New-AxiomValue) }
    elseif ($_ -eq 'JWT__SecretKey=') { 'JWT__SecretKey=' + (New-AxiomValue) }
    else { $_ }
} | Set-Content .env -Encoding ascii
```

Alternatively, copy `.env.example` to `.env` and fill both blank entries manually. Use a strong SQL Server password and an independent random JWT secret generated from at least 32 random bytes. Keep `.env` private. When reusing an existing database volume, supply its current SQL Server password.

### 3. Start the application

```sh
docker compose up -d --build
docker compose ps
docker compose logs --tail 50 server
```

Compose waits for the SQL Server health check. The API runs in Development mode and applies pending EF Core migrations during startup. Wait for the API to start before submitting the form.

Open [the landing page](http://localhost:3000), [create a test account](http://localhost:3000/#signup), then [sign in](http://localhost:3000/#login). Use a disposable test password. The UI sends account requests to `http://localhost:8080`.

## Account API

Send JSON using `Content-Type: application/json`.

| Method | Path | Request fields | Expected result |
| --- | --- | --- | --- |
| POST | `/api/Account/register` | `fullName`, `email`, `password`, `confirmPassword` | 200 on success, 400 for invalid input or duplicate email |
| POST | `/api/Account/login` | `email`, `password` | 200 with `token` and `expired`, 401 for invalid credentials |

Use a password with at least eight characters, including uppercase, lowercase, a digit and a symbol. Enter the same value for confirmation. Registration and sign-in are separate calls. The sign-in token expires after one hour. The browser stores it under `jwt_token` in local storage.

## Code map

| Location | Purpose |
| --- | --- |
| `TEXT-2-CAD/src/components/` | Landing page, forms and account requests |
| `TEXT-2-CAD/src/three/` | Three.js objects and scenes |
| `server/server/Controllers/AccountContoller.cs` | Registration and sign-in |
| `server/server/Services/TokenService.cs` | Claims, role lookup and JWT generation |
| `server/server/DataBases/` and `server/server/Migrations/` | Identity context and database schema |
| `docker-compose.yml` | Local frontend, API and database services |

## Troubleshooting

- **SQL Server is unhealthy.** Check `docker compose logs --tail 50 sqlserver`. If the database volume already exists, changing the environment file alone will not change the database password.
- **The page loads but sign-in fails.** Check `docker compose logs --tail 50 server` and verify the four root environment variables are set. Open the client at `http://localhost:3000` to match the configured CORS origin.
- **Stop the stack.** Run `docker compose stop` to keep the containers and database volume.

This configuration is for local development. Review credentials, browser token storage, HTTPS, access controls and dependency warnings before deployment.
