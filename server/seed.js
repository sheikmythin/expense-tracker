
const fs = require('fs');
const path = require('path');
const db = require('./config/database');

// Read seed.json
const seedPath = path.join(__dirname, 'seed.json');
const expenses = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

// Insert expenses into database
const insertExpense = db.prepare(`
    INSERT INTO expenses (title, amount, category, date)
    VALUES (?, ?, ?, ?)
`);

const insertMany = db.transaction((expenses) => {
    for (const expense of expenses) {
        insertExpense.run(
            expense.title,
            expense.amount,
            expense.category,
            expense.date
        );
    }
});

insertMany(expenses);

console.log('Seed data inserted successfully!');

db.close();
