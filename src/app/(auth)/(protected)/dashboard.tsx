import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    console.log(" Logging out...");
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome Back, Musa! 👋</Text>
        <Text style={styles.subText}>Productivity AI Toolkit</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}> Authentication Status</Text>
          <Text style={styles.cardStatus}>100% Connected to MongoDB Database</Text>
        </View>

        {/* 👇 YAHAN PAR BUTTON ADD KIYA HAI */}
        <TouchableOpacity 
          style={styles.notesButton} 
          onPress={() => router.push('/notes')}
        >
          <Text style={styles.notesButtonText}>Go to Notes 📝</Text>
        </TouchableOpacity>

        <Text style={styles.infoText}>
          Aapka authentication system bilkul sahi chal raha hai. Ab hum yahan aapke AI features, task manager aur baaki tools ka dashboard design karenge!
        </Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', 
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
  },
  subText: {
    fontSize: 16,
    color: '#BB86FC', 
    marginTop: 5,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 12,
    width: '100%',
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  cardStatus: {
    fontSize: 14,
    color: '#4CAF50', 
  },
  /* 👇 NOTES BUTTON KI STYLES */
  notesButton: {
    backgroundColor: '#BB86FC', // Accent Purple color
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#BB86FC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, // Android par shadow ke liye
  },
  notesButtonText: {
    color: '#121212', // Dark text matching theme
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 15,
    color: '#AAA',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  logoutButton: {
    backgroundColor: '#CF6679',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  logoutButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});