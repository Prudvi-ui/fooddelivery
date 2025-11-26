import React from 'react';
import { View, Text, TouchableOpacity, Image,Alert} from 'react-native';
import { IconButton, MD2Colors,Divider} from 'react-native-paper';

export default function Logoutpage({ navigation }) {
    const handleLogout = () => {
        console.log('Button Pressed');
        Alert.alert(
          '',
          'Are you sure you want to logout?',
          [
            {
              text: 'Yes',
              onPress: () => {
                navigation.navigate('Loginpageapp')
              },
            },
            {
                text: 'No',
                style: 'cancel',
              },
          ],
          { cancelable: false }
        );
      };
    return (
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey50 }}>
                <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 100 }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35 }} onPress={() => navigation.goBack()}/>
                    <Text style={{ fontSize: 18, fontWeight: '500', marginTop:40}}>LOGOUT OPTIONS</Text>
                </View>
                <Divider />
            <Text style={{margin:15,fontSize:16,color:MD2Colors.grey600}}>CURRENT DEVICE</Text>
            <View style={{backgroundColor:'white'}}>
                <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                <View style={{margin:15}}>
                  <Text style={{fontSize:18,fontWeight:'400'}}>SAMSUNG SM-A235F</Text>
                  <Text style={{fontSize:15,color:MD2Colors.grey600}}>Active now</Text>
                </View>
                <TouchableOpacity style={{alignSelf:'center',margin:15}} onPress={handleLogout}>
                  <Text style={{fontSize:18,fontWeight:'400',color:MD2Colors.orange600}}>LOGOUT</Text>
                </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};