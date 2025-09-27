import React, { useState } from "react";
import "./CalculatorApp.css";

const CalculatorApp = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState(""); // second input
  const [result, setResult] = useState("");

  // Arithmetic operations
  const handleAddition = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) {
      setResult("Enter valid numbers");
      return;
    }
    setResult(numA + numB);
  };

  const handleSubtraction = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) {
      setResult("Enter valid numbers");
      return;
    }
    setResult(numA - numB);
  };

  const handleMultiplication = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) {
      setResult("Enter valid numbers");
      return;
    }
    setResult(numA * numB);
  };

  const handleDivision = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) {
      setResult("Enter valid numbers");
      return;
    }
    if (numB === 0) {
      setResult("Division by zero error");
      return;
    }
    setResult(numA / numB);
  };

  // Special expression: (a+b)/(a-b)*(a+b), with b = a-15
  const handleSpecialExpression = () => {
    const numA = parseFloat(a);
    if (isNaN(numA)) {
      setResult("Enter a valid number in 'a'");
      return;
    }
    const numB = numA - 15;
    if (numA - numB === 0) {
      setResult("Division by zero error");
      return;
    }
    const res = ((numA + numB) / (numA - numB)) * (numA + numB);
    setResult(res);
  };

  // MoD_Sum_square: sum of squares of digits of a
  const handleModSumSquare = () => {
    const digits = a.replace(/[^0-9]/g, "");
    if (!digits) {
      setResult("Enter a valid number in 'a'");
      return;
    }
    const sumSquare = digits
      .split("")
      .map((d) => parseInt(d) ** 2)
      .reduce((acc, val) => acc + val, 0);
    setResult(sumSquare);
  };

  // Even or Odd check for a
  const handleEvenOdd = () => {
    const num = parseInt(a);
    if (isNaN(num)) {
      setResult("Enter a valid number in 'a'");
      return;
    }
    setResult(num % 2 === 0 ? "Even" : "Odd");
  };

  return (
    <div className="calculator">
      <h2>ReactJS Calculator</h2>
      <input
        type="text"
        placeholder="Enter number a"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter number b"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />
      <div className="buttons">
        <button onClick={handleAddition}>Add</button>
        <button onClick={handleSubtraction}>Subtract</button>
        <button onClick={handleMultiplication}>Multiply</button>
        <button onClick={handleDivision}>Divide</button>
        <button onClick={handleSpecialExpression}>
          Special Expression
        </button>
        <button onClick={handleModSumSquare}>MoD_Sum_square</button>
        <button onClick={handleEvenOdd}>Even_ODD</button>
      </div>
      <div className="result">Result: {result}</div>
    </div>
  );
};

export default CalculatorApp;
