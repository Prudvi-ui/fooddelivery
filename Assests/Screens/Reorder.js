import React from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors} from 'react-native-paper';

export default function Reorder({navigation}) {
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
            <TouchableOpacity onPress={()=> navigation.goBack()}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey700} style={{marginTop:35}}/>
            </TouchableOpacity>
            <View style={{alignSelf:'center',alignItems:'center',justifyContent:'center',flex:1}}>
                <Image source={require('../Images/jar.jpg')} style={{height:200,width:350,marginBottom:70}}/>
                <Text style={{fontSize:20,fontWeight:'800'}}>Uh Oh! You don't have any food orders</Text>
                <Text style={{fontSize:15,marginTop:10}}>Order now to avail great discounts!</Text>
                <TouchableOpacity onPress={()=>navigation.navigate('Food')}>
                    <View style={{backgroundColor:MD2Colors.black,width:200,height:50,alignItems:'center',justifyContent:'center',borderRadius:10,marginTop:20}}>
                        <Text style={{color:MD2Colors.white,fontSize:20,fontWeight:'500'}}>Order Now</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};