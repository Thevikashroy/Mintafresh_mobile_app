import React, {useEffect} from 'react';
import {View, StyleSheet, Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/types';



type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

const Splash = () => {
  const navigation = useNavigation<NavigationProps>();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Navigate to the Outlet screen after 5 seconds
      navigation.replace('Outlet');
    }, 5000); // 5000 milliseconds = 5 seconds

    // Cleanup the timer when component unmounts
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* Add your splash screen logo or image here */}
      <Image
        source={require('../../assets/logo/LOGO.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '70%',
    height: '70%',
  },
});

export default Splash;
