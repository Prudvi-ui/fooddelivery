import React, { useState } from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors, Divider, TextInput} from 'react-native-paper';
export default function Walletlinkmobikwik1({navigation}){
    const [phoneNumber,setPhoneNumber]= useState('');
    const isFormValid =phoneNumber.length===10;
    return(
         <View style={{ flex: 1, backgroundColor: MD2Colors.white}}>
           <TouchableOpacity onPress={()=>navigation.navigate('Paymentbuyone')} >
            <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35 }}/>
                <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 36 }}>Link Account</Text>
                <Text style={{ fontSize: 15, color: MD2Colors.grey400, marginTop: 58, right: 105}}>Total: 30</Text>
            </View>
            <Divider />
            </TouchableOpacity>
            <Text style={{fontSize:20,margin:10,fontWeight:'500'}}>Enter mobile number to link </Text>
            <Text style={{fontSize:20,margin:10,fontWeight:'500',marginBottom:30,bottom:20}}>account</Text>
            <Image style={{height:40,width:40,borderRadius:30,marginLeft:330,bottom:100}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwBLKgulWecs7jqX2BDxOv06F78bawJ8KHA&s'}}/>
            <Text style={{color:'grey',margin:10,bottom:50}}>If you don't have an account, we will create one for you</Text>
            <TextInput label="Phone number" mode="outlined" value={phoneNumber} onChangeText={setPhoneNumber} style={{ marginBottom: 10, margin: 10,bottom:25}} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
            <TouchableOpacity style={{backgroundColor: isFormValid ? MD2Colors.orange500 : MD2Colors.grey300,margin: 10,padding: 15,borderRadius: 10,marginTop:15}} disabled={!isFormValid} onPress={()=>navigation.navigate('Walletlinkmobikwik2',{phoneNumber})}>
                <Text style={{textAlign: 'center',color: isFormValid ? 'white' : MD2Colors.grey500,fontSize: 15,fontWeight: '800'}}>Confirm and Proceed</Text>
           </TouchableOpacity>
        </View>
    )
};