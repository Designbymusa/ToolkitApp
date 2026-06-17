import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

// 👇 Yahan maine teen baar ../../../ kar diya hai taaki folder depth sahi ho jaye
import { AppDispatch, RootState } from '../../../redux/store';
import { addTask, deleteTask, fetchTasks, toggleTask } from '../../../redux/tasksSlice';

export default function TasksScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { list: tasks, loading } = useSelector((state: RootState) => state.tasks);
  const token = useSelector((state: RootState) => state.auth.token);
  const [taskTitle, setTaskTitle] = useState('');

  useEffect(() => {
    if (token) {
      dispatch(fetchTasks(token));
    }
  }, [dispatch, token]);

  const handleAddTask = () => {
    if (!taskTitle.trim()) return;
    if (token) {
      dispatch(addTask({ title: taskTitle, token }));
      setTaskTitle('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>⬅ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Task Manager ✅</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* Input Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task..."
          placeholderTextColor="#666"
          value={taskTitle}
          onChangeText={setTaskTitle}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>

      {/* Tasks List */}
      {loading ? (
        <ActivityIndicator size="large" color="#03DAC6" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.taskCard}>
              <TouchableOpacity 
                style={styles.taskTextContainer} 
                onPress={() => token && dispatch(toggleTask({ id: item._id, token }))}
              >
                <Text style={[styles.taskTitle, item.completed && styles.completedText]}>
                  {item.completed ? '✅ ' : '⭕ '} {item.title}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => token && dispatch(deleteTask({ id: item._id, token }))}>
                <Text style={styles.deleteButton}>🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No tasks for today. Chill scene hai! 😎</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  backButton: { color: '#03DAC6', fontSize: 16, fontWeight: 'bold' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
  form: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, backgroundColor: '#1E1E1E', color: '#FFF', padding: 12, borderRadius: 8, marginRight: 10, fontSize: 16, borderWidth: 1, borderColor: '#333' },
  addButton: { backgroundColor: '#03DAC6', paddingHorizontal: 20, justifyContent: 'center', borderRadius: 8 },
  addButtonText: { color: '#121212', fontSize: 16, fontWeight: 'bold' },
  taskCard: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#333' },
  taskTextContainer: { flex: 1 },
  taskTitle: { fontSize: 16, color: '#FFF' },
  completedText: { textDecorationLine: 'line-through', color: '#666' },
  deleteButton: { fontSize: 18, paddingLeft: 10 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 40, fontSize: 16 },
});