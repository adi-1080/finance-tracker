const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
}) => {
    return (
        <div className="flex justify-center items-center gap-2 mt-6">
            <button
                onClick={() =>
                    onPageChange(
                        currentPage - 1
                    )
                }
                disabled={
                    currentPage === 1
                }
                className="px-4 py-2 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Previous
            </button>

            <div className="flex gap-2">
                {Array.from(
                    {
                        length: totalPages,
                    },
                    (_, i) => i + 1
                )
                    .slice(
                        Math.max(0, currentPage - 2),
                        Math.min(
                            totalPages,
                            currentPage + 1
                        )
                    )
                    .map((page) => (
                        <button
                            key={page}
                            onClick={() =>
                                onPageChange(page)
                            }
                            className={`px-3 py-2 rounded ${
                                currentPage ===
                                page
                                    ? "bg-blue-600 text-white"
                                    : "border hover:bg-gray-100"
                            }`}
                        >
                            {page}
                        </button>
                    ))}
            </div>

            <button
                onClick={() =>
                    onPageChange(
                        currentPage + 1
                    )
                }
                disabled={
                    currentPage ===
                    totalPages
                }
                className="px-4 py-2 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Next
            </button>

            <span className="ml-4 text-gray-600">
                Page {currentPage} of{" "}
                {totalPages}
            </span>
        </div>
    );
};

export default Pagination;
