import { Stack } from "expo-router";
import { Provider } from 'react-redux';
import { store } from '../redux/store'; // Ek step peeche ja kar redux folder se store uthaye ga

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }} />
    </Provider>
  );
}