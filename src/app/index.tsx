import { Redirect } from 'expo-router';

export default function Index() {
  // Baad mein yahan Auth token check lagayenge
  return <Redirect href="/(auth)/login" />;
}