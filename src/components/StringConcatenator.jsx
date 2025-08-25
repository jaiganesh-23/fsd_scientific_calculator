"use client"

import { useState } from "react"

export default function StringConcatenator() {
  const [string1, setString1] = useState("")
  const [string2, setString2] = useState("")
  const [result, setResult] = useState("")
  const [separator, setSeparator] = useState("")

  const concatenateStrings = () => {
    const concatenated = string1 + separator + string2
    setResult(concatenated)
  }

  const clearAll = () => {
    setString1("")
    setString2("")
    setResult("")
    setSeparator("")
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result)
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">String Concatenator</h2>

      {/* Input Fields */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First String</label>
          <input
            type="text"
            value={string1}
            onChange={(e) => setString1(e.target.value)}
            placeholder="Enter first string..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Separator (optional)</label>
          <input
            type="text"
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
            placeholder="Enter separator (space, comma, etc.)"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Second String</label>
          <input
            type="text"
            value={string2}
            onChange={(e) => setString2(e.target.value)}
            placeholder="Enter second string..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={concatenateStrings}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
        >
          Concatenate
        </button>
        <button
          onClick={clearAll}
          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Output Section */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Result</label>
        <div className="relative">
          <textarea
            value={result}
            readOnly
            placeholder="Concatenated result will appear here..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none h-20 focus:outline-none"
          />
          {result && (
            <button
              onClick={copyToClipboard}
              className="absolute top-2 right-2 bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs font-medium transition-colors"
            >
              Copy
            </button>
          )}
        </div>
      </div>

      {/* Quick Separator Options */}
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Quick Separators</label>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSeparator(" ")}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm transition-colors"
          >
            Space
          </button>
          <button
            onClick={() => setSeparator(", ")}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm transition-colors"
          >
            Comma
          </button>
          <button
            onClick={() => setSeparator(" - ")}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm transition-colors"
          >
            Dash
          </button>
          <button
            onClick={() => setSeparator("")}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded text-sm transition-colors"
          >
            None
          </button>
        </div>
      </div>

      {/* String Info */}
      {(string1 || string2) && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="text-sm text-blue-800">
            <div>String 1 length: {string1.length}</div>
            <div>String 2 length: {string2.length}</div>
            <div>Result length: {result.length}</div>
          </div>
        </div>
      )}
    </div>
  )
}
