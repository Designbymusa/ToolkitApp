import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { addNote, deleteNote, fetchNotes } from '../../../redux/notesSlice'; // 👈 deleteNote import kiya
import { AppDispatch, RootState } from '../../../redux/store';

export default function NotesScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { list: notes, loading, error } = useSelector((state: RootState) => state.notes);
  const token = useSelector((state: RootState) => state.auth.token); 

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (token) {
      dispatch(fetchNotes(token));
    }
  }, [dispatch, token]);

  const handleAddNote = () => {
    if (!title.trim() || !content.trim()) return;
    if (token) {
      dispatch(addNote({ noteData: { title, content }, token }));
      setTitle('');
      setContent('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>⬅ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Notes 📝</Text>
        <View style={{ width: 50 }} />
      </View>

      {/* 🔥 NAVIGATION ROW: Tasks aur Expenses ka rasta */}
      <View style={styles.navRow}>
        <TouchableOpacity onPress={() => router.push('/tasks')} style={styles.navButtonTask}>
          <Text style={styles.navButtonText}>Tasks Manager ✅</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => router.push('/expenses')} style={styles.navButtonExpense}>
          <Text style={styles.navButtonText}>Expense Tracker 💰</Text>
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.errorText}>⚠️ {error}</Text>}

      {/* Input Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Note Title"
          placeholderTextColor="#666"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Write your note here..."
          placeholderTextColor="#666"
          multiline
          numberOfLines={4}
          value={content}
          onChangeText={setContent}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddNote}>
          <Text style={styles.addButtonText}>Add Note</Text>
        </TouchableOpacity>
      </View>

      {/* Notes List with Delete Icon */}
      {loading ? (
        <ActivityIndicator size="large" color="#BB86FC" />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.noteCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.noteTitle}>{item.title}</Text>
                <Text style={styles.noteContent}>{item.content}</Text>
              </View>
              
              {/* 🗑️ Delete Button */}
              <TouchableOpacity onPress={() => token && dispatch(deleteNote({ id: item._id, token }))}>
                <Text style={styles.deleteIcon}>🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No notes available. Add your first note! 🚀</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  backButton: { color: '#BB86FC', fontSize: 16, fontWeight: 'bold' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFF' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  navButtonTask: { flex: 1, backgroundColor: '#03DAC6', padding: 12, borderRadius: 8, marginRight: 8, alignItems: 'center' },
  navButtonExpense: { flex: 1, backgroundColor: '#FFB74D', padding: 12, borderRadius: 8, marginLeft: 8, alignItems: 'center' },
  navButtonText: { color: '#121212', fontWeight: 'bold', fontSize: 14 },
  errorText: { color: '#CF6679', textAlign: 'center', marginBottom: 10, fontSize: 14 },
  form: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#333', marginBottom: 20 },
  input: { backgroundColor: '#2A2A2A', color: '#FFF', padding: 12, borderRadius: 8, marginBottom: 12, fontSize: 16 },
  textArea: { height: 100, textAlignVertical: 'top' },
  addButton: { backgroundColor: '#BB86FC', padding: 14, borderRadius: 8, alignItems: 'center' },
  addButtonText: { color: '#121212', fontSize: 16, fontWeight: 'bold' },
  listContainer: { paddingBottom: 20 },
  noteCard: { backgroundColor: '#1E1E1E', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#333', marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  noteTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginBottom: 6 },
  noteContent: { fontSize: 14, color: '#AAA', lineHeight: 20 },
  deleteIcon: { fontSize: 22, paddingLeft: 10 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 40, fontSize: 16 },
});