"use client"

import { useState } from "react"

export default function Calculator() {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".")
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = Number.parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue
      case "-":
        return firstValue - secondValue
      case "×":
        return firstValue * secondValue
      case "÷":
        return firstValue / secondValue
      case "=":
        return secondValue
      default:
        return secondValue
    }
  }

  const performScientificOperation = (func) => {
    const inputValue = Number.parseFloat(display)
    let result

    switch (func) {
      case "sin":
        result = Math.sin((inputValue * Math.PI) / 180)
        break
      case "cos":
        result = Math.cos((inputValue * Math.PI) / 180)
        break
      case "tan":
        result = Math.tan((inputValue * Math.PI) / 180)
        break
      case "log":
        result = Math.log10(inputValue)
        break
      case "ln":
        result = Math.log(inputValue)
        break
      case "sqrt":
        result = Math.sqrt(inputValue)
        break
      case "x²":
        result = inputValue * inputValue
        break
      case "x³":
        result = inputValue * inputValue * inputValue
        break
      case "1/x":
        result = 1 / inputValue
        break
      case "π":
        result = Math.PI
        break
      case "e":
        result = Math.E
        break
      default:
        return
    }

    setDisplay(String(result))
    setWaitingForOperand(true)
  }

  const Button = ({ onClick, className = "", children, ...props }) => (
    <button
      onClick={onClick}
      className={`h-12 text-lg font-medium rounded-lg transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  )

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
      {/* Display */}
      <div className="bg-gray-900 text-white p-4 rounded-lg mb-4 text-right">
        <div className="text-2xl font-mono overflow-hidden">{display}</div>
      </div>

      {/* Scientific Functions Row 1 */}
      <div className="grid grid-cols-5 gap-2 mb-2">
        <Button
          onClick={() => performScientificOperation("sin")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          sin
        </Button>
        <Button
          onClick={() => performScientificOperation("cos")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          cos
        </Button>
        <Button
          onClick={() => performScientificOperation("tan")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          tan
        </Button>
        <Button
          onClick={() => performScientificOperation("log")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          log
        </Button>
        <Button
          onClick={() => performScientificOperation("ln")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          ln
        </Button>
      </div>

      {/* Scientific Functions Row 2 */}
      <div className="grid grid-cols-5 gap-2 mb-2">
        <Button
          onClick={() => performScientificOperation("sqrt")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          √
        </Button>
        <Button
          onClick={() => performScientificOperation("x²")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          x²
        </Button>
        <Button
          onClick={() => performScientificOperation("x³")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          x³
        </Button>
        <Button
          onClick={() => performScientificOperation("1/x")}
          className="bg-blue-100 hover:bg-blue-200 text-blue-800"
        >
          1/x
        </Button>
        <Button onClick={() => performScientificOperation("π")} className="bg-blue-100 hover:bg-blue-200 text-blue-800">
          π
        </Button>
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-4 gap-2">
        {/* Row 1 */}
        <Button onClick={clear} className="bg-red-500 hover:bg-red-600 text-white">
          C
        </Button>
        <Button onClick={() => performScientificOperation("e")} className="bg-blue-100 hover:bg-blue-200 text-blue-800">
          e
        </Button>
        <Button
          onClick={() => setDisplay(display.slice(0, -1) || "0")}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          ⌫
        </Button>
        <Button onClick={() => performOperation("÷")} className="bg-orange-500 hover:bg-orange-600 text-white">
          ÷
        </Button>

        {/* Row 2 */}
        <Button onClick={() => inputNumber(7)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          7
        </Button>
        <Button onClick={() => inputNumber(8)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          8
        </Button>
        <Button onClick={() => inputNumber(9)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          9
        </Button>
        <Button onClick={() => performOperation("×")} className="bg-orange-500 hover:bg-orange-600 text-white">
          ×
        </Button>

        {/* Row 3 */}
        <Button onClick={() => inputNumber(4)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          4
        </Button>
        <Button onClick={() => inputNumber(5)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          5
        </Button>
        <Button onClick={() => inputNumber(6)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          6
        </Button>
        <Button onClick={() => performOperation("-")} className="bg-orange-500 hover:bg-orange-600 text-white">
          -
        </Button>

        {/* Row 4 */}
        <Button onClick={() => inputNumber(1)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          1
        </Button>
        <Button onClick={() => inputNumber(2)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          2
        </Button>
        <Button onClick={() => inputNumber(3)} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          3
        </Button>
        <Button onClick={() => performOperation("+")} className="bg-orange-500 hover:bg-orange-600 text-white">
          +
        </Button>

        {/* Row 5 */}
        <Button onClick={() => inputNumber(0)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 col-span-2">
          0
        </Button>
        <Button onClick={inputDecimal} className="bg-gray-100 hover:bg-gray-200 text-gray-800">
          .
        </Button>
        <Button onClick={() => performOperation("=")} className="bg-green-500 hover:bg-green-600 text-white">
          =
        </Button>
      </div>
    </div>
  )
}
