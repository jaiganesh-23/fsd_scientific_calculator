"use client"

import { useState } from "react"
import Calculator from "./components/Calculator.jsx"
import StringConcatenator from "./components/StringConcatenator.jsx"

export default function Home() {
  const [activeTab, setActiveTab] = useState("calculator")

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Scientific Calculator & String Tools</h1>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-md">
            <button
              onClick={() => setActiveTab("calculator")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "calculator" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-blue-500"
              }`}
            >
              Calculator
            </button>
            <button
              onClick={() => setActiveTab("strings")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "strings" ? "bg-blue-500 text-white" : "text-gray-600 hover:text-blue-500"
              }`}
            >
              String Tools
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex justify-center">
          {activeTab === "calculator" ? <Calculator /> : <StringConcatenator />}
        </div>
      </div>
    </div>
  )
}
