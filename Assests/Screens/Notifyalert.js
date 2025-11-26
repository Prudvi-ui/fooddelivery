import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import {  MD2Colors } from 'react-native-paper';

export default function Notifyalert({ navigation }) {
  const [showNotificationOptions, setShowNotificationOptions] = useState(false);
  
  const handleContinue = () => {
    setShowNotificationOptions(true);
  };

  const handleAllow = () => {
    navigation.navigate('main');
    setShowNotificationOptions(false);
  };

  const handleDontAllow = () => {
    navigation.navigate('main');
    setShowNotificationOptions(false);
  };

  return (
    <View style={{ backgroundColor: MD2Colors.white, flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ margin: 10 }}>
        <Text style={{ fontSize: 30, fontWeight: 'bold', marginTop: 20 }}>Get updates on your order status</Text>
        <View style={{ marginTop: 25 }}>
          <Text style={{ color: MD2Colors.grey500, fontSize: 18 }}>Allow push notifications to get real-time</Text>
          <Text style={{ color: MD2Colors.grey500, fontSize: 18 }}>updates on your order status.</Text>
        </View>
        <Image source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS41MKFzscUTGVHgqSKvlbbdSwbnckCQBdzSA&s'}}style={{ height: 480, width: 400, marginTop: 10 }}/>
        <View style={{ margin: 15 }}>
          <TouchableOpacity style={{backgroundColor: MD2Colors.orange500,borderRadius: 15,padding: 15}} onPress={handleContinue}>
            <Text style={{textAlign: 'center',color: MD2Colors.white,fontWeight: 'bold',fontSize: 18}}>Turn On Notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{backgroundColor: MD2Colors.white,borderRadius: 15,padding: 15,marginTop: 10}} onPress={() => navigation.navigate('main')}>
            <Text style={{textAlign: 'center',color: MD2Colors.orange500,fontWeight: 'bold',fontSize: 18}}>Not now</Text>
          </TouchableOpacity>
        </View>
      </View>
      {showNotificationOptions && (
        <View style={{position: 'absolute',top: '60%',alignItems: 'center',backgroundColor: MD2Colors.white,borderRadius: 15,borderWidth: 1,borderColor: MD2Colors.grey500,padding: 20,shadowColor: '#000',shadowOpacity: 0.2,shadowRadius: 2,margin:40}}>
          <Text style={{fontSize: 18,fontWeight: 'bold',marginBottom: 20,textAlign: 'center'}}>Allow Swiggy to send you notifications?</Text>
          <View style={{flexDirection: 'row',justifyContent: 'space-evenly',width: '100%'}}>
            <View style={{flexDirection:'column'}}>
            <TouchableOpacity style={{paddingVertical: 10,paddingHorizontal: 20,borderRadius: 8,justifyContent: 'center',alignItems: 'center'}}onPress={handleAllow}>
              <Text style={{textAlign: 'center',color:MD2Colors.blue600,fontWeight: 'bold',fontSize: 18}}>Allow</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{paddingVertical: 10,paddingHorizontal: 20,borderRadius: 8,justifyContent: 'center',alignItems: 'center'}}onPress={handleDontAllow}>
              <Text style={{textAlign: 'center',color: MD2Colors.blue600,fontWeight: 'bold',fontSize: 18}}>Don't Allow</Text>
            </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}
