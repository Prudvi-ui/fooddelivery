import React from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors} from 'react-native-paper';

export default function Clearcart({navigation}) {
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
            <TouchableOpacity onPress={()=> navigation.goBack()}>
                <IconButton icon="arrow-left" size={32} iconColor={MD2Colors.grey500} style={{marginTop:35}}/>
            </TouchableOpacity>
            <View style={{alignSelf:'center',alignItems:'center',justifyContent:'center',flex:1}}>
                <Image source={require('../Images/cart.jpeg')} style={{height:200,width:350,marginBottom:70}}/>
                <Text style={{fontSize:20,fontWeight:'800'}}>Good Food is Always Cooking</Text>
                <Text style={{fontSize:15,marginTop:10}}>Your cart is empty. Add something from the menu</Text>
                <TouchableOpacity onPress={()=>navigation.navigate('Food')}>
                    <View style={{backgroundColor:MD2Colors.deepOrange100,width:200,height:50,alignItems:'center',justifyContent:'center',borderRadius:10,marginTop:20}}>
                        <Text style={{color:MD2Colors.deepOrange600,fontSize:20,fontWeight:'500'}}>Browse Restaurants</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};