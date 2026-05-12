import { useState } from "react";

import api from "../utils/api";

const TransactionForm = ({
    fetchTransactions,
}) => {
    const [form, setForm] =
        useState({
            type: "income",
            description: "",
            amount: "",
        });

    const handleSubmit = async (e) => {
        e.preventDefault();

        await api.post(
            "/transactions",
            form
        );

        setForm({
            type: "income",
            description: "",
            amount: "",
        });

        fetchTransactions();
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded-xl shadow-md space-y-4"
        >
            <select
                className="w-full border p-2 rounded"
                value={form.type}
                onChange={(e) =>
                    setForm({
                        ...form,
                        type: e.target.value,
                    })
                }
            >
                <option value="income">
                    Income
                </option>

                <option value="expense">
                    Expense
                </option>
            </select>

            <input
                type="text"
                placeholder="Description"
                className="w-full border p-2 rounded"
                value={form.description}
                onChange={(e) =>
                    setForm({
                        ...form,
                        description:
                            e.target.value,
                    })
                }
            />

            <input
                type="number"
                placeholder="Amount"
                className="w-full border p-2 rounded"
                value={form.amount}
                onChange={(e) =>
                    setForm({
                        ...form,
                        amount:
                            e.target.value,
                    })
                }
            />

            <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Add Transaction
            </button>
        </form>
    );
};

export default TransactionForm;