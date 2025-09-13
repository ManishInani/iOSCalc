import { useState, useEffect } from "react";

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForOperand: boolean;
  previousCalculation: string;
}

export default function Calculator() {
  const [state, setState] = useState<CalculatorState>({
    display: "0",
    previousValue: null,
    operation: null,
    waitingForOperand: false,
    previousCalculation: "",
  });

  const inputNumber = (num: string) => {
    if (state.waitingForOperand) {
      setState((prev) => ({
        ...prev,
        display: num,
        waitingForOperand: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        display: prev.display === "0" ? num : prev.display + num,
      }));
    }
  };

  const inputDecimal = () => {
    if (state.waitingForOperand) {
      setState((prev) => ({
        ...prev,
        display: "0.",
        waitingForOperand: false,
      }));
    } else if (state.display.indexOf(".") === -1) {
      setState((prev) => ({
        ...prev,
        display: prev.display + ".",
      }));
    }
  };

  const clear = () => {
    setState({
      display: "0",
      previousValue: null,
      operation: null,
      waitingForOperand: false,
      previousCalculation: "",
    });
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue === null) {
      setState((prev) => ({
        ...prev,
        previousValue: inputValue,
        operation: nextOperation,
        waitingForOperand: true,
      }));
    } else if (state.operation) {
      const currentValue = state.previousValue || 0;
      const newValue = calculate(currentValue, inputValue, state.operation);

      setState((prev) => ({
        ...prev,
        display: String(newValue),
        previousValue: newValue,
        operation: nextOperation,
        waitingForOperand: true,
        previousCalculation: nextOperation === "=" 
          ? `${formatNumber(currentValue)}${getOperationSymbol(state.operation || "")}${formatNumber(inputValue)}`
          : prev.previousCalculation,
      }));
    }
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return secondValue !== 0 ? firstValue / secondValue : firstValue;
      case "=":
        return secondValue;
      default:
        return secondValue;
    }
  };

  const getOperationSymbol = (operation: string): string => {
    switch (operation) {
      case "+": return "+";
      case "-": return "−";
      case "×": return "×";
      case "÷": return "÷";
      default: return "";
    }
  };

  const formatNumber = (num: number): string => {
    if (num.toString().length > 9) {
      return num.toExponential(2);
    }
    return num.toLocaleString();
  };

  const toggleSign = () => {
    const value = parseFloat(state.display);
    setState((prev) => ({
      ...prev,
      display: String(-value),
    }));
  };

  const percentage = () => {
    const value = parseFloat(state.display);
    setState((prev) => ({
      ...prev,
      display: String(value / 100),
    }));
  };

  const handleKeyPress = (event: KeyboardEvent) => {
    const { key } = event;
    
    if (key >= "0" && key <= "9") {
      inputNumber(key);
    } else if (key === ".") {
      inputDecimal();
    } else if (key === "+" || key === "-") {
      performOperation(key === "+" ? "+" : "-");
    } else if (key === "*") {
      performOperation("×");
    } else if (key === "/") {
      event.preventDefault();
      performOperation("÷");
    } else if (key === "Enter" || key === "=") {
      performOperation("=");
    } else if (key === "Escape" || key === "c" || key === "C") {
      clear();
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [state]);

  const displayValue = () => {
    const value = parseFloat(state.display);
    if (state.display.length > 9) {
      return value.toExponential(2);
    }
    return state.display;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "var(--calc-background)" }}>
      <div className="w-full max-w-sm mx-auto">
        <div className="p-4 rounded-3xl" style={{ backgroundColor: "var(--calc-background)" }}>
          
          {/* Display Area */}
          <div className="mb-6 px-4 py-8 text-right">
            {/* Previous calculation */}
            <div 
              className="text-lg mb-2 number-display min-h-[28px]" 
              style={{ color: "var(--calc-display-secondary)" }}
              data-testid="text-previous-calculation"
            >
              {state.previousCalculation}
            </div>
            
            {/* Current result/input */}
            <div 
              className="text-5xl md:text-6xl font-light number-display" 
              style={{ color: "var(--calc-display-text)" }}
              data-testid="text-current-display"
            >
              {displayValue()}
            </div>
          </div>
          
          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-3">
            
            {/* Row 1: AC, +/-, %, ÷ */}
            <button 
              className="calculator-button btn-function aspect-square rounded-full text-xl font-medium flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-function)", 
                color: "var(--calc-button-function-text)" 
              }}
              onClick={clear}
              data-testid="button-clear"
            >
              AC
            </button>
            
            <button 
              className="calculator-button btn-function aspect-square rounded-full text-xl font-medium flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-function)", 
                color: "var(--calc-button-function-text)" 
              }}
              onClick={toggleSign}
              data-testid="button-toggle-sign"
            >
              +/−
            </button>
            
            <button 
              className="calculator-button btn-function aspect-square rounded-full text-xl font-medium flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-function)", 
                color: "var(--calc-button-function-text)" 
              }}
              onClick={percentage}
              data-testid="button-percentage"
            >
              %
            </button>
            
            <button 
              className={`calculator-button btn-operation aspect-square rounded-full text-2xl font-light flex items-center justify-center ${state.operation === "÷" ? "active" : ""}`}
              style={{ 
                backgroundColor: state.operation === "÷" ? "var(--calc-button-operation-active)" : "var(--calc-button-operation)",
                color: state.operation === "÷" ? "var(--calc-button-operation-active-text)" : "var(--calc-button-operation-text)"
              }}
              onClick={() => performOperation("÷")}
              data-testid="button-divide"
            >
              ÷
            </button>
            
            {/* Row 2: 7, 8, 9, × */}
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("7")}
              data-testid="button-number-7"
            >
              7
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("8")}
              data-testid="button-number-8"
            >
              8
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("9")}
              data-testid="button-number-9"
            >
              9
            </button>
            
            <button 
              className={`calculator-button btn-operation aspect-square rounded-full text-2xl font-light flex items-center justify-center ${state.operation === "×" ? "active" : ""}`}
              style={{ 
                backgroundColor: state.operation === "×" ? "var(--calc-button-operation-active)" : "var(--calc-button-operation)",
                color: state.operation === "×" ? "var(--calc-button-operation-active-text)" : "var(--calc-button-operation-text)"
              }}
              onClick={() => performOperation("×")}
              data-testid="button-multiply"
            >
              ×
            </button>
            
            {/* Row 3: 4, 5, 6, − */}
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("4")}
              data-testid="button-number-4"
            >
              4
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("5")}
              data-testid="button-number-5"
            >
              5
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("6")}
              data-testid="button-number-6"
            >
              6
            </button>
            
            <button 
              className={`calculator-button btn-operation aspect-square rounded-full text-2xl font-light flex items-center justify-center ${state.operation === "-" ? "active" : ""}`}
              style={{ 
                backgroundColor: state.operation === "-" ? "var(--calc-button-operation-active)" : "var(--calc-button-operation)",
                color: state.operation === "-" ? "var(--calc-button-operation-active-text)" : "var(--calc-button-operation-text)"
              }}
              onClick={() => performOperation("-")}
              data-testid="button-subtract"
            >
              −
            </button>
            
            {/* Row 4: 1, 2, 3, + */}
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("1")}
              data-testid="button-number-1"
            >
              1
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("2")}
              data-testid="button-number-2"
            >
              2
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("3")}
              data-testid="button-number-3"
            >
              3
            </button>
            
            <button 
              className={`calculator-button btn-operation aspect-square rounded-full text-2xl font-light flex items-center justify-center ${state.operation === "+" ? "active" : ""}`}
              style={{ 
                backgroundColor: state.operation === "+" ? "var(--calc-button-operation-active)" : "var(--calc-button-operation)",
                color: state.operation === "+" ? "var(--calc-button-operation-active-text)" : "var(--calc-button-operation-text)"
              }}
              onClick={() => performOperation("+")}
              data-testid="button-add"
            >
              +
            </button>
            
            {/* Row 5: 0 (double width), ., = */}
            <button 
              className="calculator-button btn-number col-span-2 rounded-full text-2xl font-light flex items-center justify-start pl-8 h-16"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={() => inputNumber("0")}
              data-testid="button-number-0"
            >
              0
            </button>
            
            <button 
              className="calculator-button btn-number aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-number)", 
                color: "var(--calc-button-number-text)" 
              }}
              onClick={inputDecimal}
              data-testid="button-decimal"
            >
              .
            </button>
            
            <button 
              className="calculator-button btn-operation aspect-square rounded-full text-2xl font-light flex items-center justify-center"
              style={{ 
                backgroundColor: "var(--calc-button-operation)", 
                color: "var(--calc-button-operation-text)" 
              }}
              onClick={() => performOperation("=")}
              data-testid="button-equals"
            >
              =
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}
