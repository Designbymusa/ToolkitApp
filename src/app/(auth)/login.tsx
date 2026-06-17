import axios from 'axios';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux'; // 👈 Redux dispatch import kiya
import { loginSuccess } from '../../redux/authSlice'; // 👈 Auth action import kiya (path confirm kar lena)

export default function LoginScreen() {
  const router = useRouter(); 
  const dispatch = useDispatch(); // ✅ Redux dispatch initialize kiya
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 🚀 LOGIN FUNCTION
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      console.log("✈️ Sending login request for:", email);
      
      const response = await axios.post('http://192.168.100.117:5007/api/auth/login', {
        email: email,
        password: password,
      }); 

      // 👇 Jab backend se 200 OK (Success) aaye toh yeh chale:
      if (response.status === 200) {
        console.log("Token received:", response.data.token);
        
        // 🔥 REDUX MAGIC: User ka data aur Token store mein save karwa rahe hain
        dispatch(loginSuccess({
          user: response.data.user || { id: '1', name: 'Musa', email: email }, // Agar backend se user object aa raha hai, nahi toh fallback
          token: response.data.token
        }));

        // 🔥 Ab user direct Dashboard par jump karega aur token save rahega
        router.replace('/dashboard'); 
      }
    } catch (error: any) {
      console.log("❌ LOGIN ERROR:", error.response?.data || error.message);
      Alert.alert('Login Failed', error.response?.data?.message || 'Invalid Email or Password');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back! 🚀</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#666"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#666"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/register')}>
        <Text style={styles.linkText}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  linkText: { color: '#007AFF', textAlign: 'center', marginTop: 15, fontSize: 14 }
});