import {
    useEffect,
    useState,
} from "react";

import Layout from "../components/Layout";

import TransactionForm from "../components/TransactionForm";

import TransactionList from "../components/TransactionList";

import api from "../utils/api";

const Home = () => {
    const [transactions, setTransactions] =
        useState([]);

    const fetchTransactions =
        async () => {
            const { data } =
                await api.get(
                    "/transactions"
                );

            setTransactions(
                data.transactions
            );
        };

    useEffect(() => {
        fetchTransactions();
    }, []);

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
            />

            <TransactionList
                transactions={
                    transactions
                }
            />
        </Layout>
    );
};

export default Home;