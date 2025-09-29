### Install dependencies

Using PowerShell (Windows):

```powershell
irm https://deno.land/install.ps1 | iex
```

Using npm:

```powershell
npm install -g deno
```

Using Winget:

```powershell
winget install DenoLand.Deno
```

### Excecute the example

```powershell
deno run --allow-net  gadma-servers.ts
```

### Endpoints

Users

Para postular
username 'ciudadano'
password '123456'

Para subir postulaciones
username 'empleado'
password '123456'

```http

### Login
POST http://localhost:8010/login
Content-Type: application/json

{
  "username": "ciudadano",
  "password": "123456"
}

### Trae el usuario autenticado
GET http://localhost:8010/usuario


### Trae todos los perfiles de usuarios
GET http://localhost:8020/perfil-usuarios


```
