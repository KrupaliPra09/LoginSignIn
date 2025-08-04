import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const loginScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topIContainer}>
        <Image
          style={styles.ITop}
          source={require('../assets/Topvector.png')}
        />
      </View>
      <View style={styles.vHello}>
        <Text style={styles.tHello}>Hello</Text>{' '}
        <Text style={styles.tSing}>Sign in to your account</Text>
      </View>
    </View>
  );
};

export default loginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  topIContainer: {},
  ITop: {
    width: '100%',
    height: 120,
  },
  vHello: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tHello: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#262626',
  },
  tSing:{
    fontSize:20,
    fontWeight:'regular',
    color:'#262626'
  }
});
