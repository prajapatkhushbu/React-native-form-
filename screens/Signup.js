import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Signup = () => {
  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUserExist, setUserExist] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const checkEmailExists = async () => {
    const baseUrl = "https://contact-api-tyiy.vercel.app";
    const cleanEmail = email.trim();
    const encodedEmail = encodeURIComponent(cleanEmail);
    const checkUrl = `${baseUrl}/user/checkEmail/${encodedEmail}`;

    try {
      const res = await fetch(checkUrl, { method: "GET" });
      const text = await res.text();
      console.log("checkEmail status:", res.status);
      console.log("checkEmail body:", text);

      // If status is 200, email already exists
      if (res.ok) {
        setUserExist(true);
        return false; // email taken, stop signup
      }

      // If 404 or similar, email is free to use
      setUserExist(false);
      return true;
    } catch (err) {
      console.log("checkEmail fetch failed:", err?.message);
      Alert.alert("Signup Error", `Request failed: ${err?.message || "unknown error"}`);
      return false;
    }
  };

  const createNewUser = async () => {
    try {
      setLoading(true);
      const res = await axios.post('https://contact-api-tyiy.vercel.app/user/signup', {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
      });

      console.log(res.data);
      await storeData(res.data.token, res.data.firstName);
      navigation.navigate('home');
    } catch (err) {
      console.log(err);
      Alert.alert("Signup Error", "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const storeData = async (token, firstName) => {
    try {
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('firstName', firstName);
      console.log('Data stored successfully');
    } catch (e) {
      console.log('Failed to store data:', e);
    }
  };

  const submitHandler = async () => {
    if (isSubmitting) return;

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Missing Details", "Please fill all fields.");
      return;
    }

    setIsSubmitting(true);
    const emailFree = await checkEmailExists();
    setIsSubmitting(false);

    if (emailFree) {
      await createNewUser();
    }
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Create Your Account</Text>

      <TextInput
        onChangeText={(text) => setFirstName(text)}
        style={styles.inputBox}
        placeholder="First Name"
      />
      <TextInput
        onChangeText={(text) => setLastName(text)}
        style={styles.inputBox}
        placeholder="Last Name"
      />
      <TextInput
        onChangeText={(text) => setEmail(text)}
        style={styles.inputBox}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {isUserExist && <Text style={styles.errorMsg}>User already exists</Text>}

      <TextInput
        secureTextEntry={true}
        onChangeText={(text) => setPassword(text)}
        style={styles.inputBox}
        placeholder="Password"
      />

      <TouchableOpacity
        disabled={isSubmitting || isLoading}
        onPress={submitHandler}
        style={[styles.submitBtn, (isSubmitting || isLoading) && styles.disabledBtn]}
      >
        <Text style={styles.submitBtnText}>
          {isLoading && <ActivityIndicator color={'white'} />} Submit
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('login')}>
        <Text style={styles.alreadyAccountText}>
          I already have an account
          <Text style={{ color: 'royalblue', fontWeight: 'bold' }}> | Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  heading: {
    fontSize: 25,
    color: 'royalblue',
    marginTop: 100,
    marginBottom: 10,
  },
  inputBox: {
    backgroundColor: 'powderblue',
    marginTop: 9,
    width: '90%',
    padding: 12,
    borderRadius: 5,
  },
  submitBtn: {
    backgroundColor: 'royalblue',
    width: '90%',
    height: 50,
    marginTop: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnText: {
    color: 'white',
    fontSize: 18,
  },
  disabledBtn: {
    opacity: 0.7,
  },
  alreadyAccountText: {
    marginTop: 10,
    fontSize: 15,
  },
  errorMsg: {
    width: '90%',
    textAlign: 'left',
    color: 'red',
    marginTop: 5,
    marginBottom: 5,
  },
});

export default Signup;