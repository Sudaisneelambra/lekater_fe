/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */



import AppNavigator from './src/navigation/AppNavigator';
import Toast from 'react-native-toast-message';

function App() {

  return (
    <>
      <AppNavigator />
      <Toast />
    </>
  );
}

export default App;
