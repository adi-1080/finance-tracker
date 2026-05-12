import Transaction from "../models/Transaction.js";

export const createTransaction = async (
    req,
    res
) => {
    try {
        const transaction =
            await Transaction.create({
                ...req.body,
                user: req.user._id,
            });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const getTransactions = async (
    req,
    res
) => {
    try {
        const page =
            Number(req.query.page) || 1;

        const limit =
            Number(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const filters = {
            user: req.user._id,
        };

        if (req.query.type) {
            filters.type = req.query.type;
        }

        const sortField =
            req.query.sortBy || "date";

        const sortOrder =
            req.query.order === "asc"
                ? 1
                : -1;

        const transactions =
            await Transaction.find(filters)
                .sort({
                    [sortField]: sortOrder,
                })
                .skip(skip)
                .limit(limit);

        const total =
            await Transaction.countDocuments(
                filters
            );

        res.json({
            transactions,
            currentPage: page,
            totalPages: Math.ceil(
                total / limit
            ),
            total,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const updateTransaction = async (
    req,
    res
) => {
    try {
        const transaction =
            await Transaction.findById(
                req.params.id
            );

        if (!transaction) {
            return res.status(404).json({
                message:
                    "Transaction not found",
            });
        }

        const updated =
            await Transaction.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                }
            );

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const deleteTransaction = async (
    req,
    res
) => {
    try {
        const transaction =
            await Transaction.findById(
                req.params.id
            );

        if (!transaction) {
            return res.status(404).json({
                message:
                    "Transaction not found",
            });
        }

        await transaction.deleteOne();

        res.json({
            message:
                "Transaction deleted",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};