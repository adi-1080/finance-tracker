const TransactionList = ({
    transactions,
}) => {
    return (
        <div className="space-y-3 mt-4">
            {transactions.map(
                (transaction) => (
                    <div
                        key={
                            transaction._id
                        }
                        className="bg-white p-4 rounded-xl shadow-md flex justify-between"
                    >
                        <div>
                            <h2 className="font-semibold">
                                {
                                    transaction.description
                                }
                            </h2>

                            <p className="text-gray-500 text-sm">
                                {
                                    transaction.type
                                }
                            </p>
                        </div>

                        <div
                            className={`font-bold ${
                                transaction.type ===
                                "income"
                                    ? "text-green-600"
                                    : "text-red-600"
                            }`}
                        >
                            ₹
                            {
                                transaction.amount
                            }
                        </div>
                    </div>
                )
            )}
        </div>
    );
};

export default TransactionList;