import { useRef, useState } from "react";
import { createTransaction, getTransactions } from "../hooks/transactions";
import "./transactions.css";

export const Transactions = () => {
	const amountRef = useRef<HTMLInputElement>(null);
	const descriptionRef = useRef<HTMLInputElement>(null);
	const [error, setError] = useState("");
	const { data: transactions, isLoading } = getTransactions();
	const mutation = createTransaction();

	if (isLoading) {
		return (
			<div>
				<p>Loading...</p>
			</div>
		);
	}

	return (
		<div className="transactions">
			<div className="transactions-list">
				{(transactions ?? []).map((transaction) => (
					<div key={transaction.id} className="transaction-card">
						<p className="transaction-description">{transaction.description}</p>
						<p className="transaction-amount">{transaction.amount}</p>
					</div>
				))}
			</div>

			<form
				className="transaction-form"
				onSubmit={(event) => event.preventDefault()}
			>
				<div className="form-field">
					<label htmlFor="description">Description</label>
					<input
						type="text"
						name="description"
						id="description"
						ref={descriptionRef}
					/>
				</div>
				<div className="form-field">
					<label htmlFor="amount">Amount</label>
					<input type="number" name="amount" id="amount" ref={amountRef} />
				</div>

				{error && <p className="form-error">{error}</p>}

				<button
					className="save-button"
					disabled={mutation.isPending}
					onClick={() => {
						const amount = Number(amountRef.current?.value);
						const description = descriptionRef.current?.value?.trim() ?? "";

						if (!description) {
							setError("Description is required.");
							return;
						}
						if (!amount || amount <= 0) {
							setError("Amount must be a positive number.");
							return;
						}

						setError("");
						mutation.mutate(
							{
								amount,
								description,
								id: (transactions?.length ?? 0) + 1,
							},
							{
								onSuccess: () => {
									if (amountRef.current) amountRef.current.value = "";
									if (descriptionRef.current) descriptionRef.current.value = "";
								},
								onError: () => {
									setError("Failed to save transaction. Please try again.");
								},
							}
						);
					}}
				>
					{mutation.isPending ? "Saving..." : "Save"}
				</button>
			</form>
		</div>
	);
};
