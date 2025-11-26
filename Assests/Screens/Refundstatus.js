import React from 'react';
import { ScrollView, View, Text, TouchableOpacity,Image } from 'react-native';
import { IconButton, MD2Colors, Divider } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function Refundstatus({navigation}) {
    return (
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90}}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35,right:10}} />
                    <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 43,right:10}}>Refund Status</Text>
                </View>
            </TouchableOpacity>
            <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 12,margin: 20,top:15,flexDirection:'row'}}>
                <Text style={{fontSize:17,fontWeight:'300'}}>Due to some ongoing enhancements to Swiggy Money, your refunds will be {'\n'}directed to the original payment source.</Text>
                <IconButton icon="currency-inr" size={28} iconColor={MD2Colors.green600} style={{backgroundColor:MD2Colors.green100,right:50}}/>
            </View>
            <Text style={{textAlign:'center',color:MD2Colors.grey600,marginTop:30,fontSize:17}}>You don't have any past refund</Text>
        </View>
    );
};