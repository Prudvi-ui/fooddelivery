import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { IconButton, MD2Colors, Divider, Card, TextInput } from 'react-native-paper';


export default function Moneyaddbalance({ navigation }) {
    const [amount, setAmount] = useState('250');
    const [selectedAmount, setSelectedAmount] = useState('250');

    const amounts = ['250', '500', '2000', '5000'];

    return (
        <ScrollView style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
            <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, height: 120, justifyContent: 'space-between' }}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} right={10} top={10} onPress={() => navigation.goBack()} />
                <Text style={{ fontSize: 18, fontWeight: '500', flex: 1, marginRight: 10, right: 16, top: 5 }}>Add Voucher</Text>
                <Text style={{ fontSize: 18, flex: 1, color: MD2Colors.grey600, marginTop: 60, marginRight: 30, right: 170 }}>Balance:0</Text>
            </View>
            <View style={{ backgroundColor: 'white', margin: 10, borderRadius: 15, marginTop: 30, padding: 15 }}>
                <TextInput label="Enter Amount" mode="outlined" value={amount} onChangeText={setAmount} keyboardType="phone-pad" style={{ width: '92%', marginBottom: 15, marginLeft: 15 }} outlineColor={MD2Colors.grey600} activeOutlineColor={MD2Colors.orange800} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, margin: 5 }}>
                    {amounts.map((val) => (
                        <TouchableOpacity
                            key={val}
                            onPress={() => {
                                setAmount(val);
                                setSelectedAmount(val);
                            }}
                            style={{
                                borderWidth: 1,
                                borderColor: selectedAmount === val ? '#ff6600' : '#ccc',
                                backgroundColor: selectedAmount === val ? '#ffeee6' : '#fff',
                                paddingVertical: 12,
                                paddingHorizontal: 20,
                                borderRadius: 10,
                                alignItems: 'center'
                            }}
                        >
                            <Text style={{ color: '#000', fontWeight: '500' }}>₹{val}</Text>
                            {val === '500' && (
                                <Text style={{ color: '#ff6600', fontSize: 10, marginTop: 4 }}>Most Popular</Text>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={{ borderBottomWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', marginVertical: 20 }} />

                <View style={{ flexDirection: 'row', marginBottom: 20 }}>
                    <Text style={{ color: '#000' }}>Have a gift voucher? </Text>
                    <TouchableOpacity>
                        <Text style={{ color: '#00aa66', fontWeight: 'bold' }}>Redeem Now</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={{ backgroundColor: 'white', margin: 10, borderRadius: 15, marginTop: 30, padding: 15 }}>
                <Text style={{ color: 'red', fontWeight: 'bold', marginBottom: 10 }}>Note:</Text>
                <Text style={{ marginBottom: 8 }}>• Swiggy Money balances are valid for 1 year from date on credit on Swiggy</Text>
                <Text style={{ marginBottom: 8 }}>• Swiggy Money cannot be transferred to your bank account as per RBI guidelines</Text>
                <Text>• Swiggy Money can be used for food deliveries, Instamart, Dineout, and more (except minis).</Text>
            </View>
            <View style={{ backgroundColor: 'white',marginTop:160}}>
            <TouchableOpacity style={{ backgroundColor: '#28a745', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 35, margin: 15, bottom: 10 }} onPress={() => navigation.navigate('Paymentbuyone')}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Proceed to Add Balance</Text>
            </TouchableOpacity>
            </View>
        </ScrollView>
    );
};
