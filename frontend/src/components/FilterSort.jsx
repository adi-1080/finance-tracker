import { useState } from "react";

const FilterSort = ({ onFilter }) => {
    const [filters, setFilters] = useState({
        type: "",
        sortBy: "date",
        order: "desc",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        const updatedFilters = {
            ...filters,
            [name]: value,
        };
        setFilters(updatedFilters);
        onFilter(updatedFilters);
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-md space-y-4 mb-4">
            <h3 className="font-semibold text-lg">
                Filter & Sort
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
                {/* Type Filter */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Transaction Type
                    </label>
                    <select
                        name="type"
                        value={filters.type}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    >
                        <option value="">
                            All Types
                        </option>
                        <option value="income">
                            Income
                        </option>
                        <option value="expense">
                            Expense
                        </option>
                    </select>
                </div>

                {/* Sort By */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Sort By
                    </label>
                    <select
                        name="sortBy"
                        value={filters.sortBy}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    >
                        <option value="date">
                            Date
                        </option>
                        <option value="amount">
                            Amount
                        </option>
                        <option value="category">
                            Category
                        </option>
                    </select>
                </div>

                {/* Sort Order */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Order
                    </label>
                    <select
                        name="order"
                        value={filters.order}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    >
                        <option value="desc">
                            Descending
                        </option>
                        <option value="asc">
                            Ascending
                        </option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterSort;
