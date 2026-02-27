import { useEffect, useState } from "react";
import "./App.css";
function App() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("https://api.frankfurter.app/currencies")
      .then((response) => response.json())
      .then((data) => setCurrencies(Object.entries(data)));
  }, []);

  function convert() {
    fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
    )
      .then((resp) => resp.json())
      .then((data) => {
        const convertedAmount = data.rates[toCurrency].toFixed(2);
        setResult(`${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`);
      });
  }

  return (
    <div className="container">
      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        {currencies.map(([code, name]) => (
          <option key={code} value={code}>
            {code} - {name}
          </option>
        ))}
      </select>

      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        {currencies.map(([code, name]) => (
          <option key={code} value={code}>
            {code} - {name}
          </option>
        ))}
      </select>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={convert}>Convert</button>

      {result && <p>{result}</p>}
    </div>
  );
}

export default App;