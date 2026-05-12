import {
    useEffect,
    useState,
} from "react";

import Layout from "../components/Layout";

import TransactionForm from "../components/TransactionForm";

import TransactionList from "../components/TransactionList";

import FilterSort from "../components/FilterSort";

import Pagination from "../components/Pagination";

import api from "../utils/api";

const Home = () => {
    const [transactions, setTransactions] =
        useState([]);

    const [pagination, setPagination] =
        useState({
            currentPage: 1,
            totalPages: 1,
            total: 0,
        });

    const [filters, setFilters] =
        useState({
            type: "",
            sortBy: "date",
            order: "desc",
        });

    const [editingTransaction, setEditingTransaction] =
        useState(null);

    const [limit] = useState(5);

    const fetchTransactions =
        async (page = 1) => {
            try {
                const params =
                    new URLSearchParams({
                        page,
                        limit,
                        ...(filters.type && {
                            type: filters.type,
                        }),
                        sortBy: filters.sortBy,
                        order: filters.order,
                    });

                const { data } =
                    await api.get(
                        `/transactions?${params}`
                    );

                setTransactions(
                    data.transactions
                );

                setPagination({
                    currentPage:
                        data.currentPage,
                    totalPages:
                        data.totalPages,
                    total: data.total,
                });
            } catch (error) {
                console.error(
                    "Failed to fetch transactions:",
                    error
                );
            }
        };

    useEffect(() => {
        fetchTransactions(1);
    }, [filters]);

    const totalIncome =
        transactions
            .filter(
                (t) =>
                    t.type ===
                    "income"
            )
            .reduce(
                (acc, curr) =>
                    acc + curr.amount,
                0
            );

    const totalExpense =
        transactions
            .filter(
                (t) =>
                    t.type ===
                    "expense"
            )
            .reduce(
                (acc, curr) =>
                    acc + curr.amount,
                0
            );

    const handleFilterChange =
        (newFilters) => {
            setFilters(newFilters);
        };

    const handlePageChange = (page) => {
        fetchTransactions(page);
    };

    const handleDelete = (id) => {
        setTransactions(
            transactions.filter(
                (t) => t._id !== id
            )
        );

        fetchTransactions(
            pagination.currentPage
        );
    };

    const handleEdit = (transaction) => {
        setEditingTransaction(
            transaction
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleEditComplete = () => {
        setEditingTransaction(null);
        fetchTransactions(
            pagination.currentPage
        );
    };

    return (
        <Layout>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-green-100 p-4 rounded-xl">
                    <h2>
                        Total Income
                    </h2>

                    <p className="text-2xl font-bold">
                        ₹
                        {totalIncome}
                    </p>
                </div>

                <div className="bg-red-100 p-4 rounded-xl">
                    <h2>
                        Total Expense
                    </h2>

                    <p className="text-2xl font-bold">
                        ₹
                        {totalExpense}
                    </p>
                </div>

                <div className="bg-blue-100 p-4 rounded-xl">
                    <h2>Balance</h2>

                    <p className="text-2xl font-bold">
                        ₹
                        {totalIncome -
                            totalExpense}
                    </p>
                </div>
            </div>

            <TransactionForm
                fetchTransactions={
                    fetchTransactions
                }
                editingTransaction={
                    editingTransaction
                }
                onEditComplete={
                    handleEditComplete
                }
            />

            <FilterSort
                onFilter={
                    handleFilterChange
                }
            />

            <TransactionList
                transactions={
                    transactions
                }
                onDelete={handleDelete}
                onEdit={handleEdit}
            />

            {pagination.totalPages > 1 && (
                <Pagination
                    currentPage={
                        pagination.currentPage
                    }
                    totalPages={
                        pagination.totalPages
                    }
                    onPageChange={
                        handlePageChange
                    }
                />
            )}
        </Layout>
    );
};

export default Home;