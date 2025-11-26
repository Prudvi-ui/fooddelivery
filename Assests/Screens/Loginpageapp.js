import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, Text, TouchableOpacity,Alert, Image} from 'react-native';
import { MD2Colors, TextInput, PaperProvider, RadioButton, Divider } from 'react-native-paper';
import { Dropdown } from 'react-native-element-dropdown';
export default function Loginpageapp({navigation}) {
  const scaleValue = useRef(new Animated.Value(0)).current;
  const modalPosition = useRef(new Animated.Value(1000)).current;
  const [modalVisible, setModalVisible] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    const animateImageAndShowModal = () => {
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();

      setTimeout(() => {
        setModalVisible(true);
        Animated.spring(modalPosition, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      }, 1000);
    };

    animateImageAndShowModal();
  }, [scaleValue]);
  const handleContinue = () => {
    if (mobileNumber && mobileNumber.length == 10) {
      navigation.navigate('Notifyalert');
    } 
  }
  return (
    <PaperProvider>
      <View style={{ flex: 1,backgroundColor:MD2Colors.orange500}}>
       <View style={{ width: '100%',height: '100%',justifyContent: 'center',alignItems: 'center'}}>
          <Animated.Image
            source={require('../Images/swiggybg.png')}
            style={{
              width: '30%',
              height: '30%',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        </View>
        {modalVisible && (
          <Animated.View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              backgroundColor: 'white',
              borderTopLeftRadius: 25,
              borderTopRightRadius: 25,
              paddingBottom: 40,
              paddingTop: 20,
              paddingHorizontal: 20,
              transform: [{ translateY: modalPosition }],
              height: '85%',
            }}
          >
          <View style={{ width: '100%' }}>
            <Text style={{ fontSize: 20,fontWeight:'bold', marginBottom: 20, alignSelf: 'flex-start' }}>Enter your number</Text>
            <TextInput label="Mobile Number" mode="outlined" value={mobileNumber} onChangeText={setMobileNumber} keyboardType="phone-pad" style={{width: '100%',marginBottom: 15}}outlineColor={MD2Colors.orange600} activeOutlineColor={MD2Colors.orange800}/>
            <TouchableOpacity style={{backgroundColor:"lightgrey",borderRadius: 15,padding: 15,marginTop: 300}}onPress={handleContinue}>
              <Text style={{textAlign: 'center',color: MD2Colors.grey600,fontWeight: 'bold',fontSize: 18}}>Continue</Text>
            </TouchableOpacity>
            <View style={{ marginTop: 15 }}>
              <Text style={{ fontSize: 15, color: MD2Colors.grey700 }}>
                By clicking, I accept the{' '}
                <TouchableOpacity onPress={()=>navigation.navigate("Terms")}>
                  <Text style={{fontWeight: 'bold',textDecorationLine: 'underline',top: 5}}>terms of service</Text>
                </TouchableOpacity>{' '}and{' '}
                <TouchableOpacity onPress={()=>navigation.navigate("Privacypolicy")}>
                  <Text style={{fontWeight: 'bold',textDecorationLine: 'underline',top: 5}}>privacy policy</Text>
                </TouchableOpacity>
                </Text>
              </View>
            </View>
          </Animated.View>
        )}
      </View>
    </PaperProvider>
  );
};
