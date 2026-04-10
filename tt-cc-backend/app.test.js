const { test, before, after } = require("node:test");
const assert = require("node:assert");
const app = require("./app");

let server;
let baseUrl;

before(() => {
	server = app.listen(0);
	const { port } = server.address();
	baseUrl = `http://localhost:${port}`;
});

after(() => {
	server.close();
});

test("GET /transactions returns an array", async () => {
	const res = await fetch(`${baseUrl}/transactions`);
	assert.strictEqual(res.status, 200);
	const data = await res.json();
	assert.ok(Array.isArray(data));
});

test("POST /transaction/:id saves a transaction and returns updated list", async () => {
	const res = await fetch(`${baseUrl}/transaction/99`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ amount: 50, description: "Test payment" }),
	});
	assert.strictEqual(res.status, 200);
	const data = await res.json();
	assert.ok(Array.isArray(data));
	const saved = data.find((t) => t.id === 99);
	assert.ok(saved, "Transaction should be in the list");
	assert.strictEqual(saved.amount, 50);
	assert.strictEqual(saved.description, "Test payment");
});

test("POST /transaction/:id rejects empty description", async () => {
	const res = await fetch(`${baseUrl}/transaction/100`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ amount: 10, description: "" }),
	});
	assert.strictEqual(res.status, 400);
	const data = await res.json();
	assert.ok(data.error);
});

test("POST /transaction/:id rejects negative amount", async () => {
	const res = await fetch(`${baseUrl}/transaction/101`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ amount: -5, description: "Bad transaction" }),
	});
	assert.strictEqual(res.status, 400);
	const data = await res.json();
	assert.ok(data.error);
});
