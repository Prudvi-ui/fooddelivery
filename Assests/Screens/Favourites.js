import React from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors} from 'react-native-paper';

export default function Favourites({navigation}) {
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
            <TouchableOpacity onPress={()=> navigation.goBack()}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{marginTop:35,backgroundColor:MD2Colors.grey100}}/>
            </TouchableOpacity>
            <View style={{alignSelf:'center',alignItems:'center',justifyContent:'center',flex:1}}>
                <Image source={require('../Images/fav.jpg')} style={{height:200,width:250,marginBottom:70}}/>
                <Text style={{fontSize:18,fontWeight:'500'}}>WHERE IS THE LOVE?</Text>
                <Text style={{fontSize:13,marginTop:10,color:'grey'}}>Once you favorite a restaurant, it will appear here.</Text>
            </View>
        </View>
    );
};