import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Login = () => {

  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setLoading] = useState(false);

  // Store Token
  const storeData = async (token, firstName) => {
    try {
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('firstName', firstName);
      console.log('Data stored successfully');
    } catch (e) {
      console.log('Failed to store data');
    }
  };

  // Login Function
  const submitHandler = async () => {

    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Details", "Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
       "https://contact-api-tyiy.vercel.app/user/login",
        {
          email: email,
          password: password
        }
      );

      console.log(response.data);

      await storeData(response.data.token, response.data.firstName);

      setLoading(false);

      navigation.navigate('home');

    } catch (error) {
      setLoading(false);
      Alert.alert("error", "sothing  is  wrong");
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <View style={styles.wrapper}>

      <Text style={styles.heading}>Login With Your Account </Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        style={styles.inputBox}
        placeholder="Email"
        keyboardType="email-address"
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        style={styles.inputBox}
        placeholder="Password"
        secureTextEntry
      />

      <TouchableOpacity
        disabled={isLoading}
        onPress={submitHandler}
        style={[styles.submitBtn, isLoading && styles.disabledBtn]}
      >
        {isLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.submitBtnText}>Submit</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('signup')}>
        <Text style={styles.alreadyAccountText}>
          I don't have account
          <Text style={{ color: 'royalblue', fontWeight: 'bold' }}> | Signup</Text>
        </Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center'
  },
  heading: {
    fontSize: 25,
    color: 'royalblue',
    marginTop: 100,
    marginBottom: 10
  },
  inputBox: {
    backgroundColor: 'powderblue',
    marginTop: 9,
    width: '90%',
    padding: 12,
    borderRadius: 5
  },
  submitBtn: {
    backgroundColor: 'royalblue',
    width: '90%',
    height: 50,
    marginTop: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  submitBtnText: {
    color: 'white',
    fontSize: 18
  },
  disabledBtn: {
    opacity: 0.7
  },
  alreadyAccountText: {
    marginTop: 10,
    fontSize: 15,
  }
});

export default Login;