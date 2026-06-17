import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import { addExpense, deleteExpense, fetchExpenses } from '../../../redux/expensesSlice';
import { AppDispatch, RootState } from '../../../redux/store';

export default function ExpensesScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  // 👇 Yahan se loading hata diya kyunki slice mein sirf list hai
  const { list: expenses } = useSelector((state: RootState) => state.expenses);
  const token = useSelector((state: RootState) => state.auth.token);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('expense');

  useEffect(() => {
    if (token) {
      dispatch(fetchExpenses(token));
    }
  }, [dispatch, token]);

  const handleAddExpense = () => {
    if (!title.trim() || !amount.trim()) return;
    if (token) {
      dispatch(addExpense({ 
        data: { title, amount: parseFloat(amount), type }, 
        token 
      }));
      setTitle('');
      setAmount('');
    }
  };

  // Total Balance Calculation
  const totalBalance = expenses.reduce((acc, curr) => {
    return curr.type === 'income' ? acc + curr.amount : acc - curr.amount;
  }, 0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>⬅ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Expense Tracker 💰</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={[styles.balanceAmount, { color: totalBalance >= 0 ? '#4CAF50' : '#CF6679' }]}>
          Rs. {totalBalance}
        </Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Expense / Income Title"
          placeholderTextColor="#666"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Amount (Rs.)"
          placeholderTextColor="#666"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        
        {/* Type Selector Toggle */}
        <View style={styles.typeContainer}>
          <TouchableOpacity 
            style={[styles.typeButton, type === 'expense' && styles.activeExpense]} 
            onPress={() => setType('expense')}
          >
            <Text style={styles.typeText}>Expense 📉</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.typeButton, type === 'income' && styles.activeIncome]} 
            onPress={() => setType('income')}
          >
            <Text style={styles.typeText}>Income 📈</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAddExpense}>
          <Text style={styles.addButtonText}>Add Transaction</Text>
        </TouchableOpacity>
      </View>

      {/* Transactions List */}
      <FlatList
        data={expenses}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.transactionCard}>
            <View>
              <Text style={styles.transTitle}>{item.title}</Text>
              <Text style={styles.transDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[styles.transAmount, { color: item.type === 'income' ? '#4CAF50' : '#CF6679' }]}>
                {item.type === 'income' ? '+' : '-'} Rs.{item.amount}
              </Text>
              <TouchableOpacity onPress={() => token && dispatch(deleteExpense({ id: item._id, token }))}>
                <Text style={{ marginLeft: 15, fontSize: 16 }}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No transactions yet. Zero kharcha! 🪙</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  // 👇 Yahan RustifyContent ko badal kar bilkul sahi justifyContent kar diya hai!
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  backButton: { color: '#FFB74D', fontSize: 16, fontWeight: 'bold' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
  balanceCard: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  balanceLabel: { color: '#AAA', fontSize: 14, marginBottom: 5 },
  balanceAmount: { fontSize: 28, fontWeight: 'bold' },
  form: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#333', marginBottom: 20 },
  input: { backgroundColor: '#2A2A2A', color: '#FFF', padding: 12, borderRadius: 8, marginBottom: 12, fontSize: 16 },
  typeContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  typeButton: { flex: 1, padding: 12, alignItems: 'center', borderRadius: 8, backgroundColor: '#2A2A2A', marginHorizontal: 5 },
  activeExpense: { backgroundColor: '#CF6679' },
  activeIncome: { backgroundColor: '#4CAF50' },
  typeText: { color: '#FFF', fontWeight: 'bold' },
  addButton: { backgroundColor: '#FFB74D', padding: 14, borderRadius: 8, alignItems: 'center' },
  addButtonText: { color: '#121212', fontSize: 16, fontWeight: 'bold' },
  transactionCard: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#333' },
  transTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  transDate: { fontSize: 12, color: '#666', marginTop: 4 },
  transAmount: { fontSize: 16, fontWeight: 'bold' },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 40, fontSize: 16 },
});