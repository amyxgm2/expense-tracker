import { useContext, useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";
import { ExpenseContext } from "../context/ExpenseContext";
import styles from "./HomeScreen.styles";

export default function HomeScreen() {
  const { expenses, addExpense } = useContext(ExpenseContext);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (!title || !amount) return;

    addExpense({
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      date: new Date().toISOString(),
      category: "General",
    });

    setTitle("");
    setAmount("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Daily Expense Tracker</Text>

      <TextInput
        style={styles.input}
        placeholder="Expense title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      <Button title="Add Expense" onPress={handleAdd} />

      <Text style={styles.subheader}>Logged Expenses</Text>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={styles.expenseItem}>
            {item.title} — ${item.amount}
          </Text>
        )}
      />
    </View>
  );
}
