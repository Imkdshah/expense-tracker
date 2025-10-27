import React, { useState } from 'react';

const App = () => {
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [otherCategory, setOtherCategory] = useState('');
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const [showOtherCategoryInput, setShowOtherCategoryInput] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  const handleCategoryChange = (e) => {
    const selectedCategory = e.target.value;
    setCategory(selectedCategory);
    setShowOtherCategoryInput(selectedCategory === 'Other');
  };

  const handleAddExpense = () => {
    let finalCategory = category;
    if (category === 'Other') {
      finalCategory = otherCategory;
    }
    if (!amount || !finalCategory) {
      setMessage('Amount and Category are required.');
      return;
    }

    const newExpense = {
      date: date,
      amount: parseFloat(amount),
      category: finalCategory,
      comment: comment,
    };

    setExpenses([...expenses, newExpense]);
    setMessage('Expense added successfully!');
    setAmount('');
    setCategory('');
    setComment('');
    setOtherCategory('');
    setShowOtherCategoryInput(false);
  };

  const handleCopyToClipboard = () => {
    if (expenses.length === 0) {
      setCopyStatus('No expenses to copy.');
      return;
    }

    try {
      let csvContent = "";
      
      expenses.forEach(expense => {
        const row = `${expense.date}\t${expense.amount.toFixed(2)}\t${expense.category}\t${expense.comment}`;
        csvContent += row + "\n";
      });

      const tempTextArea = document.createElement("textarea");
      tempTextArea.value = csvContent;
      document.body.appendChild(tempTextArea);
      tempTextArea.select();
      document.execCommand('copy');
      document.body.removeChild(tempTextArea);

      setCopyStatus('Copied!');
    } catch (err) {
      console.error('Failed to copy text:', err);
      setCopyStatus('Failed to copy.');
    }
    setTimeout(() => setCopyStatus(''), 2000);
  };
  
  // Inline SVG for the Copy icon
  const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
      <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7z" />
      <path fillRule="evenodd" d="M11 2a1 1 0 00-1 1v1H9a2 2 0 00-2 2v2a2 2 0 00-2 2v5a2 2 0 002 2h6a2 2 0 002-2v-5a2 2 0 00-2-2V9a2 2 0 00-2-2h-1V3a1 1 0 00-1-1zM9 7a1 1 0 011-1h.001c.264 0 .52.053.768.158A1 1 0 0112 7v1a1 1 0 01-1 1h-1a1 1 0 01-1-1V7z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-5 bg-gray-100 font-sans">
      <div className="w-full max-w-lg p-8 bg-white rounded-xl shadow-lg flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">Expense Tracker</h1>

        <div className="flex flex-col gap-2">
          <label htmlFor="date" className="text-sm font-medium text-gray-600">Date</label>
          <input
            id="date"
            type="text"
            className="w-full px-4 py-3 text-sm text-gray-500 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none"
            value={date}
            readOnly
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="amount" className="text-sm font-medium text-gray-600">Amount Spent</label>
          <input
            id="amount"
            type="number"
            className="w-full px-4 py-3 text-sm text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="e.g., 25.50"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="text-sm font-medium text-gray-600">Category</label>
          <select
            name="category"
            id="category"
            className="w-full px-4 py-3 text-sm text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            onChange={handleCategoryChange}
            value={category}
          >
            <option value="">Select a category</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Personal">Personal</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {showOtherCategoryInput && (
          <div className="flex flex-col gap-2">
            <label htmlFor="otherCategory" className="text-sm font-medium text-gray-600">Custom Category</label>
            <input
              id="otherCategory"
              type="text"
              className="w-full px-4 py-3 text-sm text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="Enter custom category"
              value={otherCategory}
              onChange={(e) => setOtherCategory(e.target.value)}
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="comment" className="text-sm font-medium text-gray-600">Comment</label>
          <textarea
            id="comment"
            className="w-full px-4 py-3 text-sm text-gray-800 rounded-lg border border-gray-300 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            placeholder="e.g., Dinner with friends"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
        </div>

        <button
          onClick={handleAddExpense}
          className="w-full py-3 text-lg font-semibold text-white bg-blue-600 rounded-xl shadow-md hover:bg-blue-700 transition-all focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          Add Expense
        </button>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full py-3 text-lg font-semibold text-white bg-green-600 rounded-xl shadow-md hover:bg-green-700 transition-all focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          Show All Expenses
        </button>

        {message && (
          <div className="p-4 mt-2 bg-green-100 text-green-700 rounded-lg text-center font-medium">
            {message}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative transform transition-all">
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
              Your Expenses
            </h2>
            <div className="flex justify-center mb-4">
              <button
                onClick={handleCopyToClipboard}
                className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-all"
              >
                Copy to Excel
                <CopyIcon />
              </button>
            </div>
            {copyStatus && <div className="text-center text-sm text-blue-500 mb-4">{copyStatus}</div>}
            
            {expenses.length === 0 ? (
              <p className="text-center text-gray-500">No expenses added yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left table-auto">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="p-3 text-sm font-medium text-gray-500">Date</th>
                      <th className="p-3 text-sm font-medium text-gray-500">Amount</th>
                      <th className="p-3 text-sm font-medium text-gray-500">Category</th>
                      <th className="p-3 text-sm font-medium text-gray-500">Comment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((expense, index) => (
                      <tr key={index} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                        <td className="p-3 text-sm text-gray-800">{expense.date}</td>
                        <td className="p-3 text-sm text-gray-800">${expense.amount.toFixed(2)}</td>
                        <td className="p-3 text-sm text-gray-800">{expense.category}</td>
                        <td className="p-3 text-sm text-gray-800">{expense.comment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
