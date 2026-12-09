import React, { useState } from 'react'
import Test from './Test'

const App = () => {

const[amount, setAmount] = useState(1);

const[fromCurrency, setFromCurrency] = useState("USD");
const[toCurrency, setToCurrency] = useState("EUR");
const[result, setResult] = useState(null);
const[loading, setLoading] = useState(false);
const[error, setError] = useState(null);

const handleswap = () => {
  setFromCurrency(toCurrency);
  setToCurrency(fromCurrency);
  setResult(null);
}

const handleConvert = async () => {
if (!amount || amount <= 0) {
    setError("Please enter a valid amount");
    return;
}

if (fromCurrency === toCurrency) {
    setResult(Number(amount).toFixed(2));
    setError("the currencies are the same");
    return;
}

setLoading(true);
setError("");

try {
    const response = await fetch(
`https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`
    );
if (!response.ok) {
    throw new Error("Failed to fetch exchange rates");
}

const data = await response.json();
setResult((Number(amount) * data.rates[toCurrency]).toFixed(2));
 } catch (error) {
    setError("Error occurred while fetching exchange rates");
}finally {
    setLoading(false);
} 




}
  return (
    <div className='container'>
        
      <section className='card'>
        <h1>Currency Converter</h1>

        <p>Convert your Currency in real time</p>

        <label>Enter Amount</label>
        <input type="number" value={amount} onChange={(e)=> setAmount(e.target.value)} placeholder='Enter Amount' />


<section className='overall'>
        <div>
          <label>From </label>
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="JPY">JPY - Japanese Yen</option>
            <option value="CAD">CAD - Canadian Dollar</option>
            <option value="AUD">AUD - Australian Dollar</option>
            
          </select>
        </div>


        <button className='swap' onClick={handleswap}>
          ⇄
        </button>


          <div>
          <label>To </label>
          <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="JPY">JPY - Japanese Yen</option>
            <option value="CAD">CAD - Canadian Dollar</option>
            <option value="AUD">AUD - Australian Dollar</option>
            

          </select>
        </div>
</section>


<button className='convert-btn' onClick={handleConvert} disabled={loading}>
{loading ? "Converting..." : "Convert currency"}
        </button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}


{result !== null && !error && (
  <div className='result'>
    <h2> Conversion Result</h2>
    <p>
        <strong>
      {amount} {fromCurrency} = {result} {toCurrency}
      </strong>
    </p>
  </div>
)}

    
      </section>
    </div>
  )
}

export default App