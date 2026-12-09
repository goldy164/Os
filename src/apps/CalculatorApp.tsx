import React, {useState} from 'react';
import {Delete} from 'lucide-react';

type Operator = '+' | '-' | '×' | '÷';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [storedValue, setStoredValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [expression, setExpression] = useState('');

  const formatNumber = (num: number): string => {
    if (!Number.isFinite(num)) return 'Error';
    const rounded = Math.round(num * 1e10) / 1e10;
    const str = String(rounded);
    return str.length > 12 ? rounded.toExponential(6) : str;
  };

  const compute = (left: number, right: number, op: Operator): number | 'Error' => {
    switch (op) {
      case '+':
        return left + right;
      case '-':
        return left - right;
      case '×':
        return left * right;
      case '÷':
        return right === 0 ? 'Error' : left / right;
    }
  };

  const handleDigit = (digit: string) => {
    if (display === 'Error') {
      setDisplay(digit);
      setStoredValue(null);
      setOperator(null);
      setExpression('');
      setWaitingForOperand(false);
      return;
    }

    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
      return;
    }

    if (display.replace('-', '').length >= 12) return;
    setDisplay(display === '0' ? digit : display + digit);
  };

  const handleDecimal = () => {
    if (display === 'Error') {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (nextOp: Operator) => {
    if (display === 'Error') return;
    const inputValue = parseFloat(display);

    if (storedValue !== null && operator && !waitingForOperand) {
      const result = compute(storedValue, inputValue, operator);
      if (result === 'Error') {
        setDisplay('Error');
        setStoredValue(null);
        setOperator(null);
        setExpression('');
        setWaitingForOperand(true);
        return;
      }
      const formatted = formatNumber(result);
      setDisplay(formatted);
      setStoredValue(result);
      setExpression(`${formatted} ${nextOp}`);
    } else {
      setStoredValue(inputValue);
      setExpression(`${display} ${nextOp}`);
    }

    setOperator(nextOp);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (display === 'Error' || storedValue === null || operator === null) return;
    const inputValue = parseFloat(display);
    const result = compute(storedValue, inputValue, operator);

    setExpression(`${formatNumber(storedValue)} ${operator} ${display} =`);
    if (result === 'Error') {
      setDisplay('Error');
    } else {
      setDisplay(formatNumber(result));
    }

    setStoredValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setStoredValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setExpression('');
  };

  const handleBackspace = () => {
    if (display === 'Error' || waitingForOperand) {
      setDisplay('0');
      setWaitingForOperand(false);
      return;
    }
    if (display.length <= 1 || (display.length === 2 && display.startsWith('-'))) {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handleToggleSign = () => {
    if (display === '0' || display === 'Error') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
  };

  const handlePercent = () => {
    if (display === 'Error') return;
    const val = parseFloat(display);
    setDisplay(formatNumber(val / 100));
  };

  const keyBase =
    'flex min-h-[58px] cursor-pointer items-center justify-center rounded-2xl text-xl font-medium transition-transform duration-100 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#8DA9FF]';

  const digitKey = `${keyBase} bg-white text-slate-900 shadow-sm border border-slate-900/[0.06] hover:bg-slate-50 dark:border-white/[0.06] dark:bg-[#191E28] dark:text-slate-100 dark:hover:bg-[#202633]`;
  const utilityKey = `${keyBase} bg-slate-200/80 text-slate-700 hover:bg-slate-200 dark:bg-[#232938] dark:text-[#A5A0CF] dark:hover:bg-[#2A3143]`;
  const operatorKey = (op: Operator) =>
    `${keyBase} ${
      operator === op && waitingForOperand
        ? 'bg-[#4F6FE8] text-white dark:bg-[#8DA9FF] dark:text-[#0B0E14]'
        : 'bg-[#8DA9FF]/20 text-[#3E5DD4] hover:bg-[#8DA9FF]/30 dark:bg-[#8DA9FF]/15 dark:text-[#8DA9FF] dark:hover:bg-[#8DA9FF]/25'
    }`;

  return (
    <div className="flex h-full flex-col justify-end p-5">
      {/* Display */}
      <div className="mb-5 flex flex-col items-end justify-end rounded-2xl border border-slate-900/[0.06] bg-white px-5 py-5 dark:border-white/[0.07] dark:bg-[#151922]">
        <div className="font-mono-tech min-h-[20px] text-xs text-slate-400 tabular-nums dark:text-slate-500">
          {expression || '\u00A0'}
        </div>
        <div
          aria-live="polite"
          className="mt-1 w-full truncate text-right text-4xl font-light tracking-tight text-slate-900 tabular-nums dark:text-slate-50"
        >
          {display}
        </div>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-3">
        <button type="button" onClick={handleClear} className={utilityKey}>
          AC
        </button>
        <button type="button" onClick={handleToggleSign} className={utilityKey}>
          ±
        </button>
        <button type="button" onClick={handlePercent} className={utilityKey}>
          %
        </button>
        <button type="button" onClick={() => handleOperator('÷')} className={operatorKey('÷')}>
          ÷
        </button>

        <button type="button" onClick={() => handleDigit('7')} className={digitKey}>
          7
        </button>
        <button type="button" onClick={() => handleDigit('8')} className={digitKey}>
          8
        </button>
        <button type="button" onClick={() => handleDigit('9')} className={digitKey}>
          9
        </button>
        <button type="button" onClick={() => handleOperator('×')} className={operatorKey('×')}>
          ×
        </button>

        <button type="button" onClick={() => handleDigit('4')} className={digitKey}>
          4
        </button>
        <button type="button" onClick={() => handleDigit('5')} className={digitKey}>
          5
        </button>
        <button type="button" onClick={() => handleDigit('6')} className={digitKey}>
          6
        </button>
        <button type="button" onClick={() => handleOperator('-')} className={operatorKey('-')}>
          −
        </button>

        <button type="button" onClick={() => handleDigit('1')} className={digitKey}>
          1
        </button>
        <button type="button" onClick={() => handleDigit('2')} className={digitKey}>
          2
        </button>
        <button type="button" onClick={() => handleDigit('3')} className={digitKey}>
          3
        </button>
        <button type="button" onClick={() => handleOperator('+')} className={operatorKey('+')}>
          +
        </button>

        <button type="button" onClick={() => handleDigit('0')} className={digitKey}>
          0
        </button>
        <button type="button" onClick={handleDecimal} className={digitKey}>
          .
        </button>
        <button
          type="button"
          onClick={handleBackspace}
          aria-label="Backspace"
          className={digitKey}
        >
          <Delete className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleEquals}
          className={`${keyBase} bg-[#4F6FE8] text-white hover:bg-[#4363DB] dark:bg-[#8DA9FF] dark:text-[#0C1018] dark:hover:bg-[#9FB7FF]`}
        >
          =
        </button>
      </div>
    </div>
  );
};
