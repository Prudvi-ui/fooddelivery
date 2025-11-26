import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Text,
  ToastAndroid,
  Alert,
  View
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App({ navigation }) {
  const [textinput, settextinput] = useState('');
  const [Passwordinput, setpasswordinput] = useState('');

  const handlesignin = async () => {
    if (textinput && Passwordinput) {
      await AsyncStorage.setItem('Email', textinput);
      await AsyncStorage.setItem('pwd', Passwordinput);
      ToastAndroid.show("Sign in Successful", ToastAndroid.SHORT);
      navigation.navigate('Async1login');
    } else {
      Alert.alert('Error', 'Please enter Email and Password');
    }
  };

  const handlefacebook = () => {
    ToastAndroid.show("Sign in with Facebook Successful", ToastAndroid.SHORT);
  };

  const handleforgot = () => {
    ToastAndroid.show("Successfully Changed the Password", ToastAndroid.SHORT);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={textinput}
        placeholder="Email address"
        placeholderTextColor="white"
        onChangeText={settextinput}
      />
      <TextInput
        style={styles.input}
        value={Passwordinput}
        placeholder="Password"
        placeholderTextColor="white"
        secureTextEntry={true}
        onChangeText={setpasswordinput}
      />
      <TouchableOpacity style={styles.button1} onPress={handlesignin}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button2} onPress={handlefacebook}>
        <Text style={styles.buttonText}>Sign In using Facebook</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button3} onPress={handleforgot}>
        <Text style={styles.forgotText}>Forgot Your Password</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: 'rgb(88, 93, 102)',
  },
  input: {
    borderWidth: 1,
    width: 300,
    marginBottom: 20,
    borderColor: 'grey',
    paddingHorizontal: 15,
    fontSize: 16,
    borderRadius: 8,
    color: 'white',
  },
  button1: {
    backgroundColor: 'cyan',
    width: 300,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 15,
    borderRadius: 10,
  },
  button2: {
    backgroundColor: 'blue',
    width: 300,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 30,
    borderRadius: 10,
  },
  button3: {
    width: 300,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 30,
    borderBottomWidth: 0.5,
    borderBottomColor: 'white',
    borderRadius: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
  },
  forgotText: {
    fontSize: 10,
    color: 'lightgrey',
  },
});
