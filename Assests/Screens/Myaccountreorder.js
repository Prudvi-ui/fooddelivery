import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { IconButton, MD2Colors } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Myaccountreorder({ navigation }) {
    return (
        <LinearGradient colors={['#FFFFFF', '#FFFFFF', '#a2d2df']} locations={[0, 0.3, 1]} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <IconButton icon="arrow-left" size={32} iconColor={MD2Colors.grey500} style={{ marginTop: 35 }}/>
            </TouchableOpacity>
            <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'flex-start', flex: 1 }}>
                <Image source={require('../Images/myacc.jpeg')} style={{ height: 200, width: 420, marginTop: 30 }} />
                <Text style={{fontSize: 32,fontWeight: '800',textAlign: 'center',margin: 10}}>Apologies! one or more items in your cart are no longer available</Text>
                <Text style={{fontSize: 20,marginTop: 10,textAlign: 'center',margin: 10}}>Restaurants may have removed the item(s) from their menu</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Clearcart')}>
                    <View style={{backgroundColor: '#f4fdab',width: 200,height: 50,alignItems: 'center',justifyContent: 'center',borderRadius: 10,marginTop: 20}}>
                        <Text style={{ color: MD2Colors.deepOrange500, fontSize: 20, fontWeight: '500' }}>Clear Cart</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}
