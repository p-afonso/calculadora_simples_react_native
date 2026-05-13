import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    if (display === '0') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
  };

  const percent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+':
        return a + b;
      case '-':
        return a - b;
      case '*':
        return a * b;
      case '/':
        return b === 0 ? 0 : a / b;
      default:
        return b;
    }
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const equals = () => {
    const inputValue = parseFloat(display);
    if (previousValue !== null && operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const CalcButton = ({ label, onPress, type = 'number', wide }) => {
    const buttonStyle = [
      styles.button,
      type === 'number' && styles.buttonNumber,
      type === 'operation' && styles.buttonOperation,
      type === 'function' && styles.buttonFunction,
      wide && styles.buttonWide,
    ];
    const textStyle = [
      styles.buttonText,
      type === 'function' && styles.buttonTextDark,
    ];
    return (
      <TouchableOpacity style={buttonStyle} onPress={onPress} activeOpacity={0.7}>
        <Text style={textStyle}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerText}>Calculadora</Text>
      </View>

      <View style={styles.displayContainer}>
        <Text
          style={styles.displayText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {display}
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <CalcButton label="C" type="function" onPress={clearAll} />
          <CalcButton label="+/-" type="function" onPress={toggleSign} />
          <CalcButton label="%" type="function" onPress={percent} />
          <CalcButton label="÷" type="operation" onPress={() => performOperation('/')} />
        </View>

        <View style={styles.row}>
          <CalcButton label="7" onPress={() => inputDigit(7)} />
          <CalcButton label="8" onPress={() => inputDigit(8)} />
          <CalcButton label="9" onPress={() => inputDigit(9)} />
          <CalcButton label="×" type="operation" onPress={() => performOperation('*')} />
        </View>

        <View style={styles.row}>
          <CalcButton label="4" onPress={() => inputDigit(4)} />
          <CalcButton label="5" onPress={() => inputDigit(5)} />
          <CalcButton label="6" onPress={() => inputDigit(6)} />
          <CalcButton label="-" type="operation" onPress={() => performOperation('-')} />
        </View>

        <View style={styles.row}>
          <CalcButton label="1" onPress={() => inputDigit(1)} />
          <CalcButton label="2" onPress={() => inputDigit(2)} />
          <CalcButton label="3" onPress={() => inputDigit(3)} />
          <CalcButton label="+" type="operation" onPress={() => performOperation('+')} />
        </View>

        <View style={styles.row}>
          <CalcButton label="0" onPress={() => inputDigit(0)} wide />
          <CalcButton label="." onPress={inputDot} />
          <CalcButton label="=" type="operation" onPress={equals} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingTop: 54,
    paddingBottom: 8,
    alignItems: 'center',
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 16,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  displayText: {
    color: '#FFFFFF',
    fontSize: 80,
    fontWeight: '300',
    textAlign: 'right',
  },
  buttonsContainer: {
    padding: 8,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flex: 1,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonWide: {
    flex: 2.1,
    alignItems: 'flex-start',
    paddingLeft: 30,
  },
  buttonNumber: {
    backgroundColor: '#333333',
  },
  buttonOperation: {
    backgroundColor: '#FF9500',
  },
  buttonFunction: {
    backgroundColor: '#A5A5A5',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '400',
  },
  buttonTextDark: {
    color: '#000000',
  },
});
