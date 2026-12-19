
const express = require('express');
const cors = require('cors');
const db = require('./config/database');

const app = express();

app.use(cors())
app.use(express.json());

app.get('/api/expenses', (req, res) => {
   const expenses = db.prepare('SELECT * FROM expenses').all();

   res.json(expenses);
});
app.post('/api/expenses',(req,res)=>{
    const {title,amount,category,date}=req.body;
    const validTitle = typeof title === 'string' ? title.trim() : '';
    const validCategory = typeof category === 'string' ? category.trim() : '';
    const validAmount = Number(amount);

    if (
        !validTitle ||
        !validCategory ||
        !date ||
        !Number.isFinite(validAmount) ||
        validAmount <= 0
    ) {
        return res.status(400).json({
            message: 'Please provide valid expense details'
        });
    }
     const result = db.prepare(`INSERT INTO expenses (title,amount,category,date)
        VALUES (?,?,?,?)
     `).run(validTitle,validAmount,validCategory.trim(),date);

     res.status(201).json({
        message:"Expense added successfully",
        id:result.lastInsertRowid
     })
});
app.put('/api/expenses/:id', (req, res) => {

    const { id } = req.params;
    const { title, amount, category, date } = req.body;

    const expenseId = Number(id);
    const validTitle = typeof title === 'string' ? title.trim() : '';
    const validCategory = typeof category === 'string' ? category.trim() : '';
    const validAmount = Number(amount);

    if (!Number.isInteger(expenseId) || expenseId <= 0) {
        return res.status(400).json({
            message: 'Invalid expense ID'
        });
    }

    if (
        !validTitle ||
        !validCategory ||
        !date ||
        !Number.isFinite(validAmount) ||
        validAmount <= 0
    ) {
        return res.status(400).json({
            message: 'Please provide valid expense details'
        });
    }

    const result = db.prepare(`
        UPDATE expenses
        SET title = ?, amount = ?, category = ?, date = ?
        WHERE id = ?
    `).run(validTitle, validAmount, validCategory, date, expenseId);

    if (result.changes === 0) {
        return res.status(404).json({
            message: 'Expense not found'
        });
    }

    const updatedExpense = db.prepare(
        'SELECT * FROM expenses WHERE id = ?'
    ).get(expenseId);

    res.status(200).json(updatedExpense);
});
app.delete('/api/expenses/:id',(req,res)=>{
    const {id}=req.params;
    const result = db.prepare(`DELETE FROM expenses where id = ?`).run(id);

    if(result.changes === 0){
        return res.status(404).json({
            message:'Expense not found'
        });
    }

    res.status(200).json({
        message:'expense delete successfully'
    });
})
app.listen(5000, () => {
    console.log('Server running on port 5000');
});
 