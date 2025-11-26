import React from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors} from 'react-native-paper';

export default function Myvouchers({navigation}) {
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
            <TouchableOpacity onPress={()=> navigation.goBack()}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{marginTop:35,backgroundColor:MD2Colors.grey100}}/>
            </TouchableOpacity>
            <View style={{alignSelf:'center',alignItems:'center',justifyContent:'center',flex:1}}>
                <Image source={require('../Images/voucher.jpg')} style={{height:200,width:250,marginBottom:70}}/>
                <Text style={{fontSize:20,fontWeight:'800'}}>No scratch cards? Let's fix that!</Text>
                <Text style={{fontSize:15,marginTop:10}}>Start getting scratch cards by placing an order</Text>
                <TouchableOpacity onPress={()=>navigation.navigate('Food')}>
                    <View style={{backgroundColor:MD2Colors.black,width:150,height:50,alignItems:'center',justifyContent:'center',borderRadius:10,marginTop:20}}>
                        <Text style={{color:MD2Colors.white,fontSize:20,fontWeight:'500'}}>Order Now</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};