import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const Chatlist = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.wrapper}>
      <Text>Chatlist</Text>
      <TouchableOpacity onPress={()=>{navigation.navigate("chat")}}>
        <Text>go to chat page </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Chatlist;
