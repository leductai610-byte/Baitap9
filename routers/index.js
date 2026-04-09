import React, { useContext, useState, useEffect, useCallback } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AuthContext } from '../contexts';
import SignInScreen from '../screens/SignIn';
import HomeScreen from '../screens/Home';
import ProfileScreen from '../screens/Profile';

const AuthStack = createStackNavigator();
const authStack = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="SignIn" component={SignInScreen} />
  </AuthStack.Navigator>
);

const MainTab = createBottomTabNavigator();
const mainTab = () => (
  <MainTab.Navigator>
    <MainTab.Screen name="Home" component={HomeScreen} />
    <MainTab.Screen name="Profile" component={ProfileScreen} />
  </MainTab.Navigator>
);

const MainStack = createStackNavigator();
const mainStack = () => (
  <MainStack.Navigator screenOptions={{ headerShown: false }}>
    <MainStack.Screen name="MainTab" component={mainTab} />
  </MainStack.Navigator>
);

export default function RootRouter() {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const [restoring, setIsRestoring] = useState(true);

  // Đọc dữ liệu từ AsyncStorage
  const getLoggedInStatus = useCallback(async () => {
    try {
      const loggedInState = await AsyncStorage.getItem('LOGIN_KEY');
      setIsLoggedIn(loggedInState ? JSON.parse(loggedInState) : false);
      setIsRestoring(false);
    } catch (e) {
      setIsRestoring(false);
    }
  }, [setIsLoggedIn]);

  // Ghi dữ liệu vào AsyncStorage
  const cacheLoggedInStatus = useCallback(async (loggedInState) => {
    try {
      await AsyncStorage.setItem('LOGIN_KEY', JSON.stringify(loggedInState));
    } catch (e) {}
  }, []);

  useEffect(() => {
    getLoggedInStatus();
  }, [getLoggedInStatus]);

  useEffect(() => {
    if (!restoring) cacheLoggedInStatus(isLoggedIn);
  }, [cacheLoggedInStatus, isLoggedIn, restoring]);

  // Hiển thị loading trong lúc check AsyncStorage
  if (restoring) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? mainStack() : authStack()}
    </NavigationContainer>
  );
}