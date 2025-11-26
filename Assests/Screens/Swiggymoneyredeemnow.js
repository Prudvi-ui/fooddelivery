import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView,Alert} from 'react-native';
import { IconButton, MD2Colors, Divider, Card, TextInput } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Swiggymoneyredeemnow({ navigation }) {
    const [mobileNumber, setMobileNumber] = useState('');
    const [pin, setPin] = useState('');
    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, backgroundColor: '#f8f8f8' }}>
                <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, height: 120, justifyContent: 'space-between' }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} right={10} top={10} onPress={() => navigation.goBack()} />
                    <Text style={{ fontSize: 18, fontWeight: '500', flex: 1, marginRight: 10, right: 16, top: 5 }}>Add Voucher</Text>
                    <Text style={{ fontSize: 18, flex: 1, color: MD2Colors.grey600, marginTop: 60, marginRight: 30, right: 170 }}>Balance:0</Text>
                </View>
                <View style={{ backgroundColor: 'white', margin: 10, borderRadius: 15, marginTop: 30, padding: 15 }}>
                    <TextInput label="Enter 16 digit Code" mode="outlined" value={mobileNumber} onChangeText={setMobileNumber} keyboardType="phone-pad" style={{ width: '92%', marginBottom: 15, marginLeft: 15 }} outlineColor={MD2Colors.grey600} activeOutlineColor={MD2Colors.orange800} />
                    <TextInput label="Enter PIN" mode="outlined" value={pin} onChangeText={setPin} keyboardType="phone-pad" style={{ width: '92%', marginBottom: 15, marginLeft: 15 }} outlineColor={MD2Colors.grey600} activeOutlineColor={MD2Colors.orange800} />
                </View>
                <Text style={{ fontSize: 18, fontWeight: 'bold', margin: 20 }}>How it works</Text>
                <View style={{ margin: 10, borderRadius: 15, backgroundColor: 'white', marginTop: 5, shadowColor: 'grey' }}>
                    <Text style={{ fontSize: 15, margin: 5, color: MD2Colors.grey600 }}>  {'\u2022'} Enter the Swiggy Money 16 digit voucher code{'\n'}   you have recivied on your registered e-mail id/ {'\n'}   phone number.</Text>
                    <Text style={{ fontSize: 15, margin: 5, color: MD2Colors.grey600 }}>  {'\u2022'} Once redeemed, you can use it for Food,{'\n'}    Instamart, Genie, DoneOut etc.{'\n'} </Text>
                    <Text style={{ fontSize: 15, margin: 5, color: MD2Colors.grey600 }}>  {'\u2022'} Any balance in Swiggy Money account, cannot {'\n'}   transferred to bank account ot to another Swiggy{'\n'}   Money account as per RBI guidelines.{'\n'} </Text>
                    <Text style={{ fontSize: 15, margin: 5, color: MD2Colors.grey600 }}>  {'\u2022'} Any balance in Swiggy Money cannot be used to{'\n'}  purchase any Gift vouchers.{'\n'} </Text>
                    <Text style={{ fontSize: 15, margin: 5, color: MD2Colors.grey600 }}>  {'\u2022'} Swiggy Money balance is powered by Razorpay gift{'\n'}   cards and carries a validity of 1 year from the date{'\n'}   of credit on Swiggy.{'\n'} </Text>
                </View>
            </ScrollView>
            <View style={{ position: 'absolute', bottom: 20, width: '100%', backgroundColor: 'white', padding: 15, borderTopWidth: 1, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' }}>
                <TouchableOpacity onPress={() => {
                    Alert.alert("Success", "Gift voucher added!");
                    setMobileNumber('');
                    setPin('');
                }}
                    disabled={!(mobileNumber && pin)}
                    style={{ backgroundColor: mobileNumber && pin ? 'green' : 'rgba(0,128,0,0.4)', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 30, width: '90%', alignItems: 'center' }}>
                    <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>Add Gift Voucher</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};