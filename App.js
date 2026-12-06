import { Text, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import EventDetailsScreen from './screens/EventDetailsScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import MyTicketsScreen from './screens/MyTicketsScreen';
import ScannerScreen from './screens/ScannerScreen';
import { colors } from './theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '600' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Sign up' }} />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'TicketGo',
            // Logout goes back to the Login screen
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.replace('Login')}>
                <Text style={{ color: colors.white, fontWeight: '600' }}>Logout</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="EventDetails" component={EventDetailsScreen} options={{ title: 'Event details' }} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Checkout' }} />
        <Stack.Screen name="MyTickets" component={MyTicketsScreen} options={{ title: 'My tickets' }} />
        <Stack.Screen name="Scanner" component={ScannerScreen} options={{ title: 'Scan ticket' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


