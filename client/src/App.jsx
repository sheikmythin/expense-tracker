import { useState , useEffect } from 'react';
const API_URL = 'http://localhost:5000/api/expenses';
function App(){
  const [title,setTitle]=useState('');
  const [amount,setAmount]=useState('');
  const [category,setCategory]=useState('');
  const[date,setDate]=useState('');
  const[expenses,setExpenses]=useState([]);
  const[editingId ,setEditingId]=useState(null);

  useEffect(() => {
  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => setExpenses(data))
    .catch((error) => console.error('Error fetching expenses:', error));
}, []);

 async function handleSubmit(e){
    e.preventDefault();

    const expenseData = {
      title,
      amount:Number(amount),
      category,
      date
    };
    const isEditing = editingId !==null;
   
     try{
      const response = await fetch(isEditing ? ` ${API_URL}/${editingId}`:API_URL,{
        method: isEditing ? 'PUT':'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body : JSON.stringify(expenseData)
      });
      const data = await response.json();
      console.log("Response Status:", response.status);


      if(!response.ok){
        throw new Error(data.message || 'Failed to add expense');
      
     } 

    const latestResponse = await fetch(API_URL);

    if (!latestResponse.ok) {
      throw new Error('Failed to refresh expenses');
    }

    const latestExpenses = await latestResponse.json();

    setExpenses(latestExpenses);

    setEditingId(null);
    setTitle('');
    setAmount('');
    setCategory('');
    setDate('');
  } catch(error){
         console.error('Error adding expense',error);
  }
}
async function handleDelete(id) {
  
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
      
    if (!response.ok) {
      throw new Error('Failed to delete expense');
    }

    setExpenses(prevExpenses =>
      prevExpenses.filter(
        expense => String(expense.id) !== String(id)
      )
    );

  } catch (error) {
    console.error('Error deleting expense:', error);
  }
}     

function handleEdit(expense){
   setEditingId(expense.id);
   setTitle(expense.title);
   setAmount(String(expense.amount));
   setCategory(expense.category);
   setDate(expense.date);
}

const totalExpenses = expenses.reduce(
  (total,expense)=>total + Number(expense.amount),0
);
const totalTransaction = expenses.length;
    return (
      <>
      <div className="expense-form">
           <h2>Add new Expense</h2>

           <form onSubmit={handleSubmit}>
            <input type="text" 
            placeholder="Expense Title" 
            value={title}
            onChange={(e)=>setTitle(e.target.value)}/>
            <input type="number"
            placeholder='Amount'
            min = "1"
            value={amount}
            onChange={(e)=>setAmount(e.target.value)} />


            <select value={category}
            onChange={(e)=>setCategory(e.target.value)} required>
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Other">Other</option>
            </select>

            <input type="date"
            value={date}
            onChange={(e)=>setDate(e.target.value)} />

            <button type="submit">{editingId !==null ? 'Update Expense':'Add Expense'}</button>
           </form>
      </div>
      
      <div className="app">
         <h1>Expense Tracker</h1>

        <div className="dashboard">
          <div className="card">
           <h3>Total Expenses</h3>
           <h2>₹{totalExpenses}</h2>
          </div>

           <div className="card">
            <h3>Total Transaction</h3>
            <h2>{totalTransaction}</h2>
            </div>
        </div>
            <div className="recent-expenses">
              <h2>Recent Expenses</h2>
             <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {expenses.length === 0 ? (
                  <tr>
                    <td colSpan="5">No expenses found</td>
                  </tr>
                ):(
                  expenses.map((expense)=>(
                    <tr key={expense.id}>
                          <td>{expense.title}</td>
                          <td>{expense.category}</td>
                          <td>{expense.date}</td>
                          <td>{expense.amount}</td>
                          <td>
                            <button type='button' onClick={()=>handleEdit(expense)}>
                              Edit
                            </button>
                            <button type="button" onClick={()=> handleDelete(expense.id)}>
                              Delete
                            </button>
                            </td>    
                    </tr>
                  ))
                )}
              </tbody>
              </table> 
            </div>
            
      </div>
</>
    );
}
export default App