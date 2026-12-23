import express from 'express'
import { authMiddleware } from '../middlewares/authMiddleware.middleware.js'
import { addExpense } from '../controllers/expense/addExpense.controller.js'
import { expenseSearcher } from '../controllers/expense/expenseSearcher.controller.js'
import { updateExpense } from '../controllers/expense/updateExpense.controller.js'
import { deleteExpense } from '../controllers/expense/deleteExpense.controller.js'
import { verifyRole } from '../middlewares/verifyRole.middleware.js'


const expenseRouter = express.Router()


expenseRouter.route("/add-expense").post(authMiddleware, verifyRole("receptionist"), addExpense)

expenseRouter.route("/expense-searcher").post(authMiddleware, verifyRole("receptionist"), expenseSearcher)

expenseRouter.route("/update-expense").patch(authMiddleware, verifyRole("receptionist"), updateExpense)

expenseRouter.route("/delete-expense").post(authMiddleware, verifyRole("receptionist"), deleteExpense)

export {expenseRouter}