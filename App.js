import React from 'react';
import { Text, View, Button, SafeAreaView, StyleSheet,TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BiographyScreen from './BiographyScreen';
import styles from './styles';


const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.containerApp}>
      <Text style={styles.titleApp}>Bienvenido</Text>
      <TouchableOpacity
        style={styles.customButton}
        onPress={() => navigation.navigate('Biografía')}
      >
        <Text style={styles.buttonText}>Biografía</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: '#9b59b6' },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Biografía" component={BiographyScreen}  />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

