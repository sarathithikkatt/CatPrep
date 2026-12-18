import React, { useState, useEffect, useRef } from 'react';
import { Calculator, X, GripHorizontal, MousePointerClick } from 'lucide-react';

/**
 * Mouse-Only TCS iON CAT On-Screen Calculator.
 * Intentionally ignores keydown events so users build authentic mouse-click speed.
 */
export const CatCalculatorModal = ({ isOpen, onClose }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [accumulator, setAccumulator] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [memory, setMemory] = useState(0);
  const [hasMemory, setHasMemory] = useState(false);

  // Draggable window position
  const [position, setPosition] = useState(() => ({
    x: typeof window !== 'undefined' ? Math.max(16, window.innerWidth - 360) : 40,
    y: 96
  }));
  const dragStateRef = useRef({ dragging: false, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dragStateRef.current.dragging) return;
      const nextX = Math.max(
        8,
        Math.min(window.innerWidth - 320, e.clientX - dragStateRef.current.offsetX)
      );
      const nextY = Math.max(
        8,
        Math.min(window.innerHeight - 120, e.clientY - dragStateRef.current.offsetY)
      );
      setPosition({ x: nextX, y: nextY });
    };

    const handleMouseUp = () => {
      dragStateRef.current.dragging = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (!isOpen) return null;

  const startDrag = (e) => {
    dragStateRef.current = {
      dragging: true,
      offsetX: e.clientX - position.x,
      offsetY: e.clientY - position.y
    };
  };

  const formatNum = (val) => {
    if (!Number.isFinite(val)) return 'Error';
    const rounded = Math.round(val * 1e10) / 1e10;
    const str = rounded.toString();
    return str.length > 14 ? rounded.toPrecision(10) : str;
  };

  const compute = (left, right, op) => {
    switch (op) {
      case '+':
        return left + right;
      case '-':
        return left - right;
      case '*':
        return left * right;
      case '/':
        return right === 0 ? NaN : left / right;
      default:
        return right;
    }
  };

  const inputDigit = (digit) => {
    if (display === 'Error') {
      setDisplay(digit);
      setWaitingForOperand(false);
      return;
    }
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display.length < 15 ? display + digit : display);
    }
  };

  const inputDecimal = () => {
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
      setDisplay(`${display}.`);
    }
  };

  const handleOperator = (nextOp) => {
    if (display === 'Error') return;
    const currentVal = parseFloat(display);

    if (accumulator === null) {
      setAccumulator(currentVal);
      setExpression(`${formatNum(currentVal)} ${nextOp}`);
    } else if (pendingOp && !waitingForOperand) {
      const result = compute(accumulator, currentVal, pendingOp);
      if (Number.isNaN(result)) {
        setDisplay('Error');
        setAccumulator(null);
        setPendingOp(null);
        setExpression('');
        setWaitingForOperand(true);
        return;
      }
      setAccumulator(result);
      setDisplay(formatNum(result));
      setExpression(`${formatNum(result)} ${nextOp}`);
    } else {
      setExpression(`${formatNum(accumulator)} ${nextOp}`);
    }

    setPendingOp(nextOp);
    setWaitingForOperand(true);
  };

  const handleEquals = () => {
    if (display === 'Error' || pendingOp === null || accumulator === null) return;
    const currentVal = parseFloat(display);
    const result = compute(accumulator, currentVal, pendingOp);
    setExpression(`${formatNum(accumulator)} ${pendingOp} ${formatNum(currentVal)} =`);
    if (Number.isNaN(result)) {
      setDisplay('Error');
    } else {
      setDisplay(formatNum(result));
    }
    setAccumulator(null);
    setPendingOp(null);
    setWaitingForOperand(true);
  };

  const handleClearAll = () => {
    setDisplay('0');
    setExpression('');
    setAccumulator(null);
    setPendingOp(null);
    setWaitingForOperand(false);
  };

  const handleClearEntry = () => {
    setDisplay('0');
    setWaitingForOperand(false);
  };

  const handleBackspace = () => {
    if (waitingForOperand || display === 'Error') return;
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  const handleNegate = () => {
    if (display === '0' || display === 'Error') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : `-${display}`);
  };

  const handleSqrt = () => {
    const val = parseFloat(display);
    if (Number.isNaN(val) || val < 0) {
      setDisplay('Error');
    } else {
      setDisplay(formatNum(Math.sqrt(val)));
    }
    setWaitingForOperand(true);
  };

  const handleReciprocal = () => {
    const val = parseFloat(display);
    if (!Number.isFinite(val) || val === 0) {
      setDisplay('Error');
    } else {
      setDisplay(formatNum(1 / val));
    }
    setWaitingForOperand(true);
  };

  const handlePercent = () => {
    const val = parseFloat(display);
    if (Number.isNaN(val)) return;
    const pct = accumulator !== null ? (accumulator * val) / 100 : val / 100;
    setDisplay(formatNum(pct));
    setWaitingForOperand(true);
  };

  const handleMemory = (action) => {
    const val = parseFloat(display);
    switch (action) {
      case 'MC':
        setMemory(0);
        setHasMemory(false);
        break;
      case 'MR':
        setDisplay(formatNum(memory));
        setWaitingForOperand(true);
        break;
      case 'MS':
        if (Number.isFinite(val)) {
          setMemory(val);
          setHasMemory(true);
          setWaitingForOperand(true);
        }
        break;
      case 'M+':
        if (Number.isFinite(val)) {
          setMemory((prev) => prev + val);
          setHasMemory(true);
          setWaitingForOperand(true);
        }
        break;
      case 'M-':
        if (Number.isFinite(val)) {
          setMemory((prev) => prev - val);
          setHasMemory(true);
          setWaitingForOperand(true);
        }
        break;
      default:
        break;
    }
  };

  const blockKeyboard = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
  };

  const memBtnClass =
    'py-1.5 rounded-lg text-[11px] font-bold bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 transition cursor-pointer select-none';
  const fnBtnClass =
    'py-2 rounded-lg text-xs font-bold bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/60 transition cursor-pointer select-none';
  const numBtnClass =
    'py-2.5 rounded-lg text-sm font-bold bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 shadow-2xs transition cursor-pointer select-none';

  const clampedLeft =
    typeof window !== 'undefined'
      ? Math.max(8, Math.min(window.innerWidth - 316, position.x))
      : position.x;
  const clampedTop =
    typeof window !== 'undefined'
      ? Math.max(8, Math.min(window.innerHeight - 120, position.y))
      : position.y;

  return (
    <div
      role="dialog"
      aria-label="CAT On-Screen Calculator"
      onKeyDown={blockKeyboard}
      style={{ left: `${clampedLeft}px`, top: `${clampedTop}px` }}
      className="fixed z-50 w-[308px] rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl overflow-hidden select-none"
    >
      {/* Draggable Header */}
      <div
        onMouseDown={startDrag}
        className="px-3.5 py-2.5 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between cursor-move"
      >
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-extrabold tracking-tight">CAT Calculator</span>
          <GripHorizontal className="w-3.5 h-3.5 text-slate-500" />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          title="Close calculator"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Mouse-Only Notice */}
      <div className="px-3 py-1 bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200/70 dark:border-amber-900/50 flex items-center justify-between text-[10px] font-semibold text-amber-800 dark:text-amber-300">
        <span className="flex items-center gap-1">
          <MousePointerClick className="w-3 h-3" />
          Mouse-only (TCS iON practice)
        </span>
        {hasMemory && <span className="font-black text-indigo-600 dark:text-indigo-400">M</span>}
      </div>

      {/* Display */}
      <div className="p-3 bg-white dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-right">
        <div className="text-[11px] font-mono text-slate-400 h-4 truncate">{expression}</div>
        <div
          data-testid="cat-calc-display"
          className="text-2xl font-black font-mono text-slate-900 dark:text-white tracking-tight truncate"
        >
          {display}
        </div>
      </div>

      {/* Keypad */}
      <div className="p-3 space-y-2">
        {/* Memory Row */}
        <div className="grid grid-cols-5 gap-1.5">
          {['MC', 'MR', 'MS', 'M+', 'M-'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleMemory(m)}
              className={memBtnClass}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Utility Row */}
        <div className="grid grid-cols-5 gap-1.5">
          <button type="button" onClick={handleBackspace} className={fnBtnClass} title="Backspace">
            ←
          </button>
          <button type="button" onClick={handleClearEntry} className={fnBtnClass}>
            CE
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            className="py-2 rounded-lg text-xs font-bold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 transition cursor-pointer"
          >
            C
          </button>
          <button type="button" onClick={handleNegate} className={fnBtnClass}>
            +/-
          </button>
          <button type="button" onClick={handleSqrt} className={fnBtnClass}>
            √
          </button>
        </div>

        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-5 gap-1.5">
          <button type="button" onClick={() => inputDigit('7')} className={numBtnClass}>
            7
          </button>
          <button type="button" onClick={() => inputDigit('8')} className={numBtnClass}>
            8
          </button>
          <button type="button" onClick={() => inputDigit('9')} className={numBtnClass}>
            9
          </button>
          <button type="button" onClick={() => handleOperator('/')} className={fnBtnClass}>
            /
          </button>
          <button type="button" onClick={handlePercent} className={fnBtnClass}>
            %
          </button>

          <button type="button" onClick={() => inputDigit('4')} className={numBtnClass}>
            4
          </button>
          <button type="button" onClick={() => inputDigit('5')} className={numBtnClass}>
            5
          </button>
          <button type="button" onClick={() => inputDigit('6')} className={numBtnClass}>
            6
          </button>
          <button type="button" onClick={() => handleOperator('*')} className={fnBtnClass}>
            *
          </button>
          <button type="button" onClick={handleReciprocal} className={fnBtnClass}>
            1/x
          </button>

          <button type="button" onClick={() => inputDigit('1')} className={numBtnClass}>
            1
          </button>
          <button type="button" onClick={() => inputDigit('2')} className={numBtnClass}>
            2
          </button>
          <button type="button" onClick={() => inputDigit('3')} className={numBtnClass}>
            3
          </button>
          <button type="button" onClick={() => handleOperator('-')} className={fnBtnClass}>
            -
          </button>
          <button
            type="button"
            onClick={handleEquals}
            className="row-span-2 rounded-lg text-base font-black bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition cursor-pointer flex items-center justify-center"
          >
            =
          </button>

          <button
            type="button"
            onClick={() => inputDigit('0')}
            className={`col-span-2 ${numBtnClass}`}
          >
            0
          </button>
          <button type="button" onClick={inputDecimal} className={numBtnClass}>
            .
          </button>
          <button type="button" onClick={() => handleOperator('+')} className={fnBtnClass}>
            +
          </button>
        </div>
      </div>
    </div>
  );
};
