import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const API_URL = "http://localhost:3000";

type Transaction = {
	amount: number;
	description: string;
	id: number;
};

const getTransactionsFn = async (): Promise<Transaction[]> => {
	const response = await fetch(`${API_URL}/transactions`);

	if (!response.ok) {
		throw new Error(`Response status: ${response.status}`);
	}

	return response.json();
};

const postTransaction = async ({ amount, id, description }: Transaction): Promise<Transaction> => {
	const response = await fetch(`${API_URL}/transaction/${id}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ amount, description }),
	});

	if (!response.ok) {
		throw new Error(`Response status: ${response.status}`);
	}

	return response.json();
};

export const getTransactions = () => {
	const query = useQuery({
		queryKey: ["transactions"],
		queryFn: getTransactionsFn,
	});

	return { data: query.data, isLoading: query.isLoading };
};

export const createTransaction = () => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: ({ amount, id, description }: Transaction) =>
			postTransaction({ amount, id, description }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["transactions"] });
		},
	});

	return mutation;
};
