import React from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors} from 'react-native-paper';

export default function Restaurants({navigation}) {
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
            <TouchableOpacity onPress={()=> navigation.goBack()}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{marginTop:35,backgroundColor:MD2Colors.grey100}}/>
            </TouchableOpacity>
            <View style={{alignSelf:'center',alignItems:'center',justifyContent:'center',flex:1}}>
                <Image source={require('../Images/jar.jpg')} style={{height:200,width:350,marginBottom:70}}/>
                <Text style={{fontSize:20,fontWeight:'800'}}>You have not hidden any restaurant yet</Text>
                <Text style={{fontSize:15,marginTop:10}}>Restaurants will start appearing here once you hide them</Text>
                <TouchableOpacity onPress={()=>navigation.navigate('Profilehome')}>
                    <View style={{backgroundColor:MD2Colors.black,width:200,height:50,alignItems:'center',justifyContent:'center',borderRadius:10,marginTop:20}}>
                        <Text style={{color:MD2Colors.white,fontSize:20,fontWeight:'500'}}>Back to my Account</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};