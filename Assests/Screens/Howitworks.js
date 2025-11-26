import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { IconButton, MD2Colors, Divider, Card } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Howitworks({ navigation }) {

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, backgroundColor: '#f8f8f8' }}>
                <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, height: 120, justifyContent: 'space-between' }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} right={10} top={5} onPress={() => navigation.goBack()} />
                    <Text style={{ fontSize: 18, fontWeight: '500', flex: 1, marginRight: 10, right: 16, top: 5 }}>How it works</Text>
                </View>
                <View style={{ margin: 10, borderRadius: 15, backgroundColor: 'white', marginTop: 30, shadowColor: 'grey' }}>
                    <Text style={{ fontSize: 16, margin: 10, color: MD2Colors.grey600 }}>  {'\u2022'} Swiggy Money can be used to pay for all your{'\n'} Swiggy orders(Food,Instamart,Genie,DineOut,etc.)</Text>
                    <Text style={{ fontSize: 16, margin: 10, color: MD2Colors.grey600 }}>  {'\u2022'} Swiggy Money balance carries a validity of 1 year{'\n'} for the date of credit on Swiggy</Text>
                    <Text style={{ fontSize: 16, margin: 10, color: MD2Colors.grey600 }}>  {'\u2022'} Any balance in Swiggy Money account, cannot be{'\n'} transferred to bank account ot to another Swiggy{'\n'} Money account as per RBI guidelines.</Text>
                    <Text style={{ fontSize: 16, margin: 10, color: MD2Colors.grey600 }}>  {'\u2022'} Any balance in Swiggy Money account cannot be{'\n'} used to purchase any Gift vouchers.</Text>
                    <Text style={{ fontSize: 16, margin: 10, color: MD2Colors.grey600 }}>  {'\u2022'} Swiggy money is powered by underlying pre-paid{'\n'} instrument (PPI) Gift Cards by Razorpay.</Text>
                    <View style={{ borderBottomWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', marginVertical: 20 }} />
                    <Text style={{ fontSize: 15, bottom: 15,color:MD2Colors.grey600,margin:15,left:10}}>
                        Click here to view{' '}
                        <TouchableOpacity onPress={()=> navigation.navigate('Terms')}>
                          <Text style={{ color:MD2Colors.grey600, fontWeight: 'bold',fontSize:16,textDecorationLine:'underline',top:5}}>Terms & Conditions</Text>
                        </TouchableOpacity>
                    </Text>
                </View>

            </ScrollView>
        </View>
    );
};