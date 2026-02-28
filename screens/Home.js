import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Chatlist from './Chatlist';
import StatusList from './StatusList';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Tab = createMaterialTopTabNavigator();

const Home = () => {
  const [firstName, setFirstName] = useState('')

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
    const fName = await AsyncStorage.getItem('firstName');
    if (fName) {
      setFirstName(fName)
    }
  }

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.firstName}>{firstName}</Text>
      </View>

      <Tab.Navigator>
        <Tab.Screen name="ChatList" component={Chatlist} />
        <Tab.Screen name="StatusList" component={StatusList} />
      </Tab.Navigator>
    </>
  )
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    height: 100,
    backgroundColor: 'royalblue',
    padding: 10,
    justifyContent: 'center'
  },
  firstName: {
    color: 'white',
    fontSize: 30,
    textTransform: 'capitalize'
  }
})

export default Home