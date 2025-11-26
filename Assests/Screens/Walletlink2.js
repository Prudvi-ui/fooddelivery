import React, { useState,useEffect} from 'react';
import { View, Text, TouchableOpacity, Alert, Image } from 'react-native';
import { IconButton, MD2Colors, Divider, TextInput} from 'react-native-paper';
export default function Walletlink2({navigation,route}) {
    const [phoneNumber, setPhoneNumber] = useState('');
    useEffect(() => {
            if (route.params?.phoneNumber) {
              setPhoneNumber(route.params.phoneNumber);
            }
        }, [route.params?.phoneNumber]);
    const [form, setForm] = useState({
                otp: '',
              });
    const isFormValid =form.otp;
    const handleChange = (field, value) => {
        setForm(prev => ({
            ...prev,
            [field]: value,
        }));
    };
    const handleProceed = () => {
        Alert.alert('Success', 'Account linked successfully');
    };
    return(
        <View style={{ flex: 1, backgroundColor: MD2Colors.white}}>
          <TouchableOpacity  onPress={()=>navigation.navigate('Walletlinkphonepe1')}>
            <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35 }}/>
                <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 36 }}>Link Account</Text>
                <Text style={{ fontSize: 15, color: MD2Colors.grey400, marginTop: 58, right: 105}}>Total: 30</Text>
            </View>
            <Divider />
          </TouchableOpacity>
            <Text style={{fontSize:20,margin:10,fontWeight:'500'}}>Enter OTP recived on </Text>
            <Text style={{fontSize:20,margin:10,fontWeight:'500',marginBottom:30,bottom:20}}>{phoneNumber}</Text>
            <Image style={{height:40,width:40,borderRadius:30,marginLeft:330,bottom:100}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNKPIjqCe07YG6F3Ikr9NRjFr42AmuvuRr2A&s'}}/>
            <TextInput label="Enter OTP" mode="outlined" value={form.otp} onChangeText={value => handleChange('otp', value)} style={{ marginBottom: 10, margin: 10,bottom:50}} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
            <TouchableOpacity style={{backgroundColor:MD2Colors.orange100,borderRadius:15,padding:7,width:80,marginLeft:300,marginBottom:50,bottom:100}} onPress={() => { Alert.alert('OTP Resent', `OTP resent to ${phoneNumber}`)}}>
                <Text style={{color:MD2Colors.orange800,textAlign:'center',fontSize:15,fontWeight:'800'}}>Resend</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{backgroundColor: isFormValid ? MD2Colors.orange500 : MD2Colors.grey300,margin: 10,padding: 15,borderRadius: 10,bottom:90}} onPress={handleProceed} disabled={!isFormValid}>
               <Text style={{textAlign: 'center',color: isFormValid ? 'white' : MD2Colors.grey500,fontSize: 15,fontWeight: '800'}}>Verify and Link Account</Text>
            </TouchableOpacity>  
        </View>
    )
};