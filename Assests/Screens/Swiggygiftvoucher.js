import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, TextInput } from 'react-native';
import { IconButton, MD2Colors, Card } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Swiggygiftvoucher({ navigation }) {
    const [selectedAmount, setSelectedAmount] = useState('2000');
    const [message, setMessage] = useState('');
    const maxLength = 50;
    const cardOptions = [
        { emoji: '🙂', value: '1000' },
        { emoji: '😃', value: '2000', label: 'Popular' },
        { emoji: '😍', value: '5000' },
        { emoji: '❤️', value: 'Custom' },
    ];

    return (
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                <View style={{ backgroundColor: 'white' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
                            <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35, right: 10 }} />
                            <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 43, right: 10 }}>Swiggy gift voucher</Text>
                            <TouchableOpacity onPress={()=>navigation.navigate('Swiggymoneygcfaqs')}>
                                <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 43, marginLeft: 140 }}>FAQ</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                    <Image source={require('../Images/gift.jpeg')} style={{ height: 210, width: '95%', margin: 10 }} />
                    <View style={{ borderBottomWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', marginVertical: 20 }} />
                    <Text style={{ fontSize: 18, color: MD2Colors.grey600, margin: 15 }}>Choose an amount</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {cardOptions.map((card, index) => {
                            const isSelected = selectedAmount === card.value;
                            return (
                                <TouchableOpacity key={index} onPress={() => setSelectedAmount(card.value)}>
                                    <Card style={{ height: 100, width: 80, borderRadius: 20, borderWidth: 2, borderColor: isSelected ? 'orange' : MD2Colors.grey400, marginHorizontal: 10, marginVertical: 10, backgroundColor: isSelected ? '#fff8e1' : 'white', alignItems: 'center', justifyContent: 'center', paddingVertical: 10 }}>
                                        {card.label && (
                                            <View style={{ backgroundColor: 'purple', alignSelf: 'center', width: 62, height: 20, borderBottomLeftRadius: 7, borderBottomRightRadius: 7, position: 'absolute', bottom: 65 }}>
                                                <Text style={{ textAlign: 'center', color: 'white', fontSize: 12 }}>{card.label}</Text>
                                            </View>
                                        )}
                                        <Text style={{ fontSize: 32, textAlign: 'center' }}>{card.emoji}</Text>
                                        <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: '500', marginTop: 8 }}>{card.value}</Text>
                                    </Card>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                    <View style={{ borderBottomWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', marginVertical: 20 }} />
                    <Text style={{ fontSize: 18, color: MD2Colors.grey600, margin: 15 }}>Add a message (optional)</Text>
                    <View style={{ borderWidth: 1, borderColor: MD2Colors.grey400, margin: 15, padding: 5, borderRadius: 15 }}>
                        <TextInput style={{ fontSize: 17, height: 80, textAlignVertical: 'top', margin: 5 }}
                            placeholder="Happy ordering on Swiggy!"
                            multiline
                            maxLength={maxLength}
                            value={message}
                            onChangeText={setMessage}
                        />
                        <Text style={{ fontSize: 15, color: '#999', textAlign: 'right', marginBottom: 10, margin: 5 }}>{message.length}/{maxLength}</Text>
                    </View>
                </View>
                <View style={{ margin: 10, borderRadius: 15, borderColor: MD2Colors.grey400,borderWidth:1, backgroundColor: 'white' }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', margin: 10 }}>How it works</Text>
                    <Text style={{fontSize:16,margin:10}}>  {'\u2022'} Purchase Swiggy gift voucher with Debit{'\n'}  card, UPI or Net banking.</Text>
                    <Text style={{fontSize:16,margin:10}}>  {'\u2022'} Share it with a message and redemption{'\n'}  link with your loved one.</Text>
                    <Text style={{fontSize:16,margin:10}}>  {'\u2022'} When receiver claims the voucher, the{'\n'}  amount will be added to Swiggy Money, {'\n'}  which can be used across Food, Instamrt,{'\n'}  DineOut, Genie, and more.</Text>
                    <Text style={{fontSize:16,margin:10}}>  {'\u2022'} The gift voucher will expire by 31-Aug-2025,{'\n'}  and should be claimed before that.</Text>   
                </View>
            </ScrollView>
            <View style={{ position: 'absolute', bottom: 15, width: '100%', backgroundColor: 'white', padding: 15, borderTopWidth: 1, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' }}>
                <TouchableOpacity style={{ backgroundColor: 'green', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 30, width: '90%', alignItems: 'center' }} onPress={()=>navigation.navigate('Paymentbuyone')}>
                    <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}> {selectedAmount === 'Custom' ? 'Proceed to Pay' : `Proceed to Pay ₹${selectedAmount}`}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
