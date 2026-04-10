const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");

let transactions = [
	{
		id: 1,
		amount: 0,
		description: "Test transaction",
	},
];

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/transactions", (req, res) => {
	res.send(transactions);
});

app.post("/transaction/:id", (req, res) => {
	const { amount, description } = req.body;
	const id = parseInt(req.params.id);

	if (isNaN(id)) {
		return res.status(400).json({ error: "Invalid transaction ID." });
	}
	if (typeof description !== "string" || description.trim() === "") {
		return res.status(400).json({ error: "Description is required." });
	}
	if (typeof amount !== "number" || amount <= 0) {
		return res.status(400).json({ error: "Amount must be a positive number." });
	}

	transactions = [...transactions, { id, amount, description: description.trim() }];
	res.send(transactions);
});

module.exports = app;

if (require.main === module) {
	app.listen(port, () => {
		console.log(`Example app listening on port ${port}`);
	});
}
