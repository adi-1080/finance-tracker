import api from "../utils/api";

const TransactionList = ({
    transactions,
    onDelete,
    onEdit,
}) => {
    const handleDelete = async (id) => {
        if (
            window.confirm(
                "Are you sure you want to delete this transaction?"
            )
        ) {
            try {
                await api.delete(
                    `/transactions/${id}`
                );
                onDelete(id);
            } catch (error) {
                alert(
                    error?.response?.data
                        ?.message ||
                        "Failed to delete transaction"
                );
            }
        }
    };

    return (
        <div className="space-y-3 mt-4">
            {transactions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                    No transactions found
                </div>
            ) : (
                transactions.map(
                    (transaction) => (
                        <div
                            key={
                                transaction._id
                            }
                            className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
                        >
                            <div className="flex-1">
                                <h2 className="font-semibold">
                                    {
                                        transaction.description
                                    }
                                </h2>

                                <div className="flex gap-4 text-sm text-gray-500">
                                    <p>
                                        {
                                            transaction.category
                                        }
                                    </p>
                                    <p>
                                        {new Date(
                                            transaction.date
                                        ).toLocaleDateString()}
                                    </p>
                                    <p className="capitalize">
                                        {
                                            transaction.type
                                        }
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div
                                    className={`font-bold text-lg ${
                                        transaction.type ===
                                        "income"
                                            ? "text-green-600"
                                            : "text-red-600"
                                    }`}
                                >
                                    {transaction.type ===
                                    "income"
                                        ? "+"
                                        : "-"}
                                    ₹
                                    {
                                        transaction.amount
                                    }
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() =>
                                            onEdit(
                                                transaction
                                            )
                                        }
                                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(
                                                transaction._id
                                            )
                                        }
                                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                )
            )}
        </div>
    );
};

export default TransactionList;