// file: servers.ts

// --- Sesión en memoria (solo 1 usuario logueado a la vez para este ejemplo) ---
let currentUser: string | null = null;

// --- Usuarios válidos hardcodeados ---
const validUsers: Record<string, string> = {
	ciudadano: "123456",
	empleado: "123456",
};

// --- Servidor en puerto 8010 ---
Deno.serve({ port: 8010 }, async (req) => {
	const url = new URL(req.url);

	// --- Login ---
	if (url.pathname === "/login" && req.method === "POST") {
		const body = await req.json().catch(() => null);
		if (!body?.username || !body?.password) {
			return new Response(JSON.stringify({ error: "Bad Request" }), {
				status: 400,
				headers: { "Content-Type": "application/json" },
			});
		}

		const { username, password } = body;
		if (validUsers[username] && validUsers[username] === password) {
			currentUser = username; // guardar sesión en memoria
			return new Response(
				JSON.stringify({ message: "Login exitoso", user: username }),
				{
					headers: { "Content-Type": "application/json" },
				},
			);
		}

		return new Response(JSON.stringify({ error: "Unauthorized" }), {
			status: 401,
			headers: { "Content-Type": "application/json" },
		});
	}

	// --- Usuarios (requiere login) ---
	if (url.pathname === "/usuario" && req.method === "GET") {
		if (!currentUser) {
			return new Response(JSON.stringify({ error: "Unauthorized" }), {
				status: 401,
				headers: { "Content-Type": "application/json" },
			});
		}

		if (currentUser === "ciudadano") {
			return new Response(
				JSON.stringify({
					roles: [2, 11, 3],
					id: "45cc2ef8-f51e-431f-8955-937458d9390e",
					username: "ciudadano",
				}),
				{ headers: { "Content-Type": "application/json" } },
			);
		}
		if (currentUser === "empleado") {
			return new Response(
				JSON.stringify({
					roles: [14],
					id: "a83a0e05-3967-46c7-b8df-9b1c931fd8c2",
					username: "empleado",
				}),
				{ headers: { "Content-Type": "application/json" } },
			);
		}
	}

	// --- Perfil usuario (requiere login) ---
	if (
		url.pathname === "/perfil-usuarios/current-user" &&
		req.method === "GET"
	) {
		if (!currentUser) {
			return new Response(JSON.stringify({ error: "Unauthorized" }), {
				status: 401,
				headers: { "Content-Type": "application/json" },
			});
		}
		return new Response(
			JSON.stringify({ id: 99, username: currentUser, rol: "demo" }),
			{ headers: { "Content-Type": "application/json" } },
		);
	}

	return new Response(JSON.stringify({ error: "Not found" }), {
		status: 404,
		headers: { "Content-Type": "application/json" },
	});
});
// --- Servidor en puerto 8020 ---
Deno.serve({ port: 8020 }, (req) => {
	const url = new URL(req.url);

	if (url.pathname === "/perfil-usuarios" && req.method === "GET") {
		return new Response(
			JSON.stringify({
				totalPages: 16,
				pageSize: 2,
				currentPage: 0,
				content: [
					{
            id: "d6a49435-cf3f-4e44-b3f7-14ae5772cd07",
            userDni: "0301995999",
            userEmail: "wilyap11@gmail.com",
            phoneNumber: "0984400489",
						userAvatar: null,

            firstName: "WILSON",
            secondName: "ANDRÉS",
						lastName: "PEÑAFIEL",
						secondLastName: "ROMERO",
            birthDate: "1989-11-27",

            houseNumber: "5A",
						address: "VÍA A SANTA MARTHA, CONDOMINIO CARMIN2",
            parish: "JAVIER LOYOLA",
						city: "AZOGUES",
            state: "CAÑAR",
            country: "ECUADOR",

						identificationType: 33,
            legalPerson: 44,
            maritialStatus: "38",
            spouse: "0302123456",

            userId: "179fcf7e-6b7d-4774-b59f-0df17b28c5e1",
            parishId: "54",
						cityId: "01",
            stateId: "03",
					},
					{
            id: "96ffc512-4675-449e-8f7d-084098c1dec9",
            userDni: "0302123457",
            userEmail: "juan1996buri@gmail.com",
            phoneNumber: "0987184008",
            userAvatar: null,

            firstName: "JUAN",
            secondName: "DANIEL",
						lastName: "BURI",
						secondLastName: "PULLA",
						birthDate: "1996-02-10",

            houseNumber: "34GF",
						address: "CALLE PRINCIPAL, CALLE SEGUNDARIA",
            parish: "BAYAS",
						city: "AZOGUES",
            state: "CAÑAR",
            country: "ECUADOR",

            identificationType: 33,
						legalPerson: 44,
            maritialStatus: "37",
						spouse: "0302789456",

						userId: "8f517ef4-4da3-417a-b722-597a2a493246",
            parishId: "52",
						cityId: "01",
            stateId: "03",

					},
				],
				totalElements: 31,
			}),
			{ headers: { "Content-Type": "application/json" } },
		);
	}

	return new Response(JSON.stringify({ error: "Not found" }), {
		status: 404,
		headers: { "Content-Type": "application/json" },
	});
});

console.log("Servidor 8010 listo ✅");
console.log("Servidor 8020 listo ✅");
