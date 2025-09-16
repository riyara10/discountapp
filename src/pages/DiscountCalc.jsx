import React, { useState } from 'react';

function DiscountCalc() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const originalPrice = parseFloat(price);
    const discountPercent = parseFloat(discount);

    if (isNaN(originalPrice) || isNaN(discountPercent)) {
      alert('Please enter valid numbers.');
      return;
    }

    const discountAmount = (originalPrice * discountPercent) / 100;
    const newPrice = originalPrice - discountAmount;

    setFinalPrice(newPrice); 
  };

  return (
    <div>
     

      <form
        onSubmit={handleSubmit}
        className="max-w-sm mx-auto border rounded p-10 m-40"
      >
        <div className="mb-5">
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Enter price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Enter price"
            required
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Enter discount (in %)
          </label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Enter discount in percentage"
            required
          />
        </div>

        <button
          type="submit"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Calculate
        </button>

        {finalPrice !== null && (
          <div className="max-w-xs mx-auto mt-5 p-3 bg-gray-100 border rounded">
            <h2 className="text-lg font-semibold text-gray-800">
              Price after Discount:
            </h2>
            <p className="mt-2 text-xl font-bold text-gray-900">Rs:{finalPrice}</p>
          </div>
        )}
      </form>
    </div>
  );
}

export default DiscountCalc;
