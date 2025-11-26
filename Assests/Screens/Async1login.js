import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App({ navigation }) {
  const [textinput, settextinput] = useState('');
  const [Passwordinput, setpasswordinput] = useState('');

  useEffect(() => {
    const loadCredentials = async () => {
      try {
        const savedEmail = await AsyncStorage.getItem('Email');
        const savedPassword = await AsyncStorage.getItem('pwd');

        if (savedEmail) settextinput(savedEmail);
        if (savedPassword) setpasswordinput(savedPassword);
      } catch (error) {
        console.log('Error loading stored credentials', error);
      }
    };

    loadCredentials();
  }, []);

  const handleLogin = async () => {
    try {
      const savedEmail = await AsyncStorage.getItem('Email');
      const savedPassword = await AsyncStorage.getItem('pwd');

      if (textinput === savedEmail && Passwordinput === savedPassword) {
        Alert.alert('Success', 'Login successful!');
        navigation.navigate('');
      } else {
        Alert.alert('Error', 'Invalid credentials');
      }
    } catch (error) {
      Alert.alert('Error', 'Login failed');
    }
  };

  return (
    <View style={{ backgroundColor: 'blue', flex: 1, alignItems: 'center' }}>
      <TouchableOpacity style={styles.lgbtn}>
        <Text style={styles.lgTextbtn}>Login</Text>
      </TouchableOpacity>

      <Icon name="hexagon-outline" size={55} color="white" style={{ marginTop: 80 }} />
      <Text style={styles.Top}>Hexagon</Text>

      <TextInput
        style={styles.input}
        value={textinput}
        placeholder="Username"
        placeholderTextColor="gray"
        onChangeText={settextinput}
      />
      <TextInput
        style={styles.input}
        value={Passwordinput}
        placeholder="Password"
        placeholderTextColor="gray"
        secureTextEntry={true}
        onChangeText={setpasswordinput}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.btndwn}>
        Don't have an account?{' '}
        <Text style={{ color: 'white', textDecorationLine: 'underline' }}>Sign up</Text>
      </Text>

      <Text style={styles.scldwn}>Login with Social Network</Text>

      <View style={styles.img1}>
        <Icon name="facebook" size={24} color="white" />
        <Icon name="twitter" size={24} color="white" />
        <Icon name="google-plus" size={24} color="white" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  lgTextbtn: {
    fontSize: 15,
    color: 'orange',
    marginTop: -160,
    marginLeft: 300,
    marginBottom: 200,
  },
  Top: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: -100,
    fontSize: 35,
  },
  input: {
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    width: 300,
    marginBottom: 20,
    borderColor: 'grey',
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: 'red',
    width: 300,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  btndwn: {
    color: 'white',
    marginTop: 15,
  },
  scldwn: {
    color: 'white',
    marginTop: 80,
  },
  img1: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
});
