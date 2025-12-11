import { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);

  // Load stored expenses on app start
  useEffect(() => {
    const loadExpenses = async () => {
      const saved = await AsyncStorage.getItem("expenses");
      if (saved) setExpenses(JSON.parse(saved));
    };
    loadExpenses();
  }, []);

  // Save expenses to storage whenever they change
  useEffect(() => {
    AsyncStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
};
