import React from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors} from 'react-native-paper';

export default function Myeatlists({navigation}) {
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
           <View style={{ position: 'relative' }}>
            <Image source={require('../Images/eat.jpg')} style={{height:500,width:'100%',top:50}}/>
            <TouchableOpacity style={{ position: 'absolute',left: 15,zIndex: 1 }} onPress={()=> navigation.goBack()}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{marginTop:35,backgroundColor:MD2Colors.grey100}}/>
            </TouchableOpacity>
           </View>
            <View style={{alignSelf:'center',alignItems:'center',justifyContent:'center',flex:1,marginTop:20}}>
                <Text style={{fontSize:13,marginTop:10,color:'grey'}}>To get started,</Text>
                <TouchableOpacity onPress={()=>navigation.navigate('Dineoutrestaurant')}>
                  <Text style={{fontSize:15,fontWeight:'500',color:MD2Colors.deepOrange500,textDecorationLine:'underline'}}>search for your favourite restaurants</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};