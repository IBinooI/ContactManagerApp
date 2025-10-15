// App.tsx
import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

import { ContactProvider } from './src/utils/ContactContext';
import ContactListScreen from './src/screens/ContactList/ContactListScreen';
import ContactDetailsScreen from './src/screens/ContactDetails/ContactDetailsScreen';
import AddContactScreen from './src/screens/AddContact/AddContactScreen';

// Enable react-native-screens for native stack optimization
enableScreens();

// Define navigation types
export type RootStackParamList = {
  ContactList: undefined;
  AddContact: { contact?: any } | undefined;
  ContactDetails: { contactId: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const screenOptions: NativeStackNavigationOptions = {
    headerStyle: { backgroundColor: '#3498db' },
    headerTintColor: '#fff',
    headerTitleStyle: { fontWeight: 'bold' },
  };

  return (
    <ContactProvider>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="ContactList"
            screenOptions={screenOptions}
          >
            <Stack.Screen
              name="ContactList"
              component={ContactListScreen}
              options={{ title: 'Contacts' }}
            />
            <Stack.Screen
              name="AddContact"
              component={AddContactScreen}
              options={({ route }) => ({
                title: route?.params?.contact ? 'Edit Contact' : 'Add Contact',
              })}
            />
            <Stack.Screen
              name="ContactDetails"
              component={ContactDetailsScreen}
              options={{ title: 'Contact Details' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </ContactProvider>
  );
}
