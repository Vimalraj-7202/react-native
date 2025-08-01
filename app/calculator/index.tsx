import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const buttons = [
  ['C', '/', '*', '⌫'],
  ['7', '8', '9', '-'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '='],
  ['0', '.'],
];

export default function Index() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const router = useRouter();

  const handlePress = (value: string) => {
    if (value === 'C') {
      setExpression('');
      setResult('');
    } else if (value === '⌫') {
      setExpression(expression.slice(0, -1));
    } else if (value === '=') {
      try {
        const evalResult = eval(expression);
        setResult(evalResult.toString());
      } catch (error) {
        setResult('Error');
      }
    } else {
      setExpression(prev => prev + value);
    }
  };

  const handleLogout = () => {
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🧮 Calculator</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="exit-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.display}>
        <Text style={styles.expression}>{expression}</Text>
        <Text style={styles.result}>{result}</Text>
      </View>

      <View style={styles.buttons}>
        {buttons.map((row, rowIndex) => {
          const paddedRow = [...row];
          while (paddedRow.length < 4) paddedRow.push('');
          return (
            <View key={rowIndex} style={styles.row}>
              {paddedRow.map((buttonValue, btnIndex) => {
                if (buttonValue === '') {
                  return <View key={btnIndex} style={[styles.button, { backgroundColor: 'transparent' }]} />;
                }
                return (
                  <TouchableOpacity
                    key={btnIndex}
                    style={[
                      styles.button,
                      buttonValue === '='
                        ? styles.equal
                        : buttonValue === 'C'
                        ? styles.clear
                        : ['+', '-', '*', '/', '⌫'].includes(buttonValue)
                        ? styles.operator
                        : {},
                    ]}
                    onPress={() => handlePress(buttonValue)}
                  >
                    <Text style={styles.buttonText}>{buttonValue}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '600',
    color: '#ffffffdd',
  },
  logoutButton: {
    padding: 8,
  },
  display: {
    backgroundColor: '#1f1f1f',
    margin: 20,
    padding: 20,
    borderRadius: 20,
    minHeight: 130,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  expression: {
    fontSize: 24,
    color: '#b0b0b0',
    textAlign: 'right',
  },
  result: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'right',
    marginTop: 10,
  },
  buttons: {
    paddingBottom: 20,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  operator: {
    backgroundColor: 'rgba(255, 160, 0, 0.15)',
    borderColor: 'rgba(255, 160, 0, 0.2)',
  },
  equal: {
    backgroundColor: 'rgba(0, 200, 83, 0.2)',
    borderColor: 'rgba(0, 200, 83, 0.3)',
  },
  clear: {
    backgroundColor: 'rgba(244, 67, 54, 0.2)',
    borderColor: 'rgba(244, 67, 54, 0.3)',
  },
  buttonText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});
