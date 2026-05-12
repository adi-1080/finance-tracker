import { useEffect, useState } from "react";

import api from "../utils/api";

const TransactionForm = ({
    fetchTransactions,
    editingTransaction,
    onEditComplete,
}) => {
    const [form, setForm] =
        useState({
            type: "income",
            description: "",
            amount: "",
            category: "",
            date: new Date()
                .toISOString()
                .split("T")[0],
        });

    useEffect(() => {
        if (editingTransaction) {
            setForm({
                type: editingTransaction.type,
                description:
                    editingTransaction.description,
                amount:
                    editingTransaction.amount,
                category:
                    editingTransaction.category ||
                    "",
                date: editingTransaction.date,
            });
        }
    }, [editingTransaction]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingTransaction) {
                // Update existing transaction
                await api.put(
                    `/transactions/${editingTransaction._id}`,
                    form
                );

                alert(
                    "Transaction updated successfully"
                );

                onEditComplete();
            } else {
                // Create new transaction
                await api.post(
                    "/transactions",
                    form
                );

                alert(
                    "Transaction added successfully"
                );
            }

            setForm({
                type: "income",
                description: "",
                amount: "",
                category: "",
                date: new Date()
                    .toISOString()
                    .split("T")[0],
            });

            fetchTransactions();
        } catch (error) {
            alert(
                error?.response?.data
                    ?.message ||
                    "Failed to save transaction"
            );
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded-xl shadow-md space-y-4 mb-4"
        >
            <h3 className="font-semibold text-lg">
                {editingTransaction
                    ? "Edit Transaction"
                    : "Add Transaction"}
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
                <select
                    className="border p-2 rounded"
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
                    className="border p-2 rounded"
                    value={form.description}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            description:
                                e.target.value,
                        })
                    }
                    required
                />

                <input
                    type="text"
                    placeholder="Category"
                    className="border p-2 rounded"
                    value={form.category}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            category:
                                e.target.value,
                        })
                    }
                />

                <input
                    type="number"
                    placeholder="Amount"
                    className="border p-2 rounded"
                    value={form.amount}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            amount:
                                e.target.value,
                        })
                    }
                    required
                />

                <input
                    type="date"
                    className="border p-2 rounded"
                    value={form.date}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            date: e.target.value,
                        })
                    }
                    required
                />
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {editingTransaction
                        ? "Update Transaction"
                        : "Add Transaction"}
                </button>

                {editingTransaction && (
                    <button
                        type="button"
                        onClick={onEditComplete}
                        className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default TransactionForm;