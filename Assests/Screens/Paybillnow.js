import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, ImageBackground, TextInput } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
export default function Paybillnow({ navigation }) {
    const screenWidth = Dimensions.get('window').width;
    const [amount, setAmount] = useState('');
    return (
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey100, alignItems: 'center', paddingTop: 40 }}>
            <View style={{ width: screenWidth, alignItems: 'center', position: 'relative', marginTop: 20 }}>
                <IconButton icon="arrow-left" size={22} iconColor="black" style={{ position: 'absolute', left: 20, top: 0, backgroundColor: 'white'}} onPress={()=> navigation.goBack()}/>
                <Text style={{ fontSize: 13, color: '#777', marginTop: 10 }}>PAYING BILL TO</Text>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#000', marginTop: 4 }}>
                    Midway - Elegant Hotel
                </Text>
                <Text style={{ fontSize: 14, color: '#777', marginTop: 2 }}>
                    Elegant Hotel, Ram Nagar, Vizag
                </Text>
            </View>
            <TextInput
                value={amount}
                onChangeText={setAmount}
                placeholder="₹0"
                keyboardType="numeric"
                style={{ fontSize: 50, fontWeight: '600', color: '#000', textAlign: 'center', borderBottomWidth: 2, borderColor: '#ccc', width: 200, paddingBottom: 8 }}
                placeholderTextColor="#888" />
            <Text style={{ fontSize: 15, color: '#777', marginTop: 5 }}>Enter total amount as shown on the bill</Text>
            <View style={{
                marginTop: 30,
                backgroundColor: '#fff8f6',
                width: screenWidth - 40,
                borderRadius: 14,
                padding: 20,
                borderWidth: 1,
                borderColor: '#fcebe6', borderColor: MD2Colors.orange100
            }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flex: 1 }}>
                        <Text style={{ color: '#aaa', fontSize: 13, marginBottom: 4 }}>Flat discount</Text>
                        <Text style={{ fontSize: 14 }}>
                            <Text style={{ fontWeight: 'bold', color: '#000' }}>Flat 15% off</Text> on total bill
                        </Text>
                    </View>

                    <Text style={{ fontSize: 20, marginHorizontal: 10 }}>+</Text>
                    <View style={{ flex: 1 }}>
                        <Text style={{ color: '#aaa', fontSize: 13, marginBottom: 4 }}>Coupons</Text>
                        <Text style={{ fontSize: 14 }}>
                            <Text style={{ fontWeight: 'bold', color: '#000' }}>Flat ₹75 off</Text> use BHIMUPI
                        </Text>
                    </View>
                </View>

                <Text style={{ marginTop: 15, fontSize: 13, color: '#777' }}>
                    + Up to extra 10% off with payment partner offers
                </Text>
            </View>
            <View style={{ marginTop:300}}>
                <TouchableOpacity
                    style={{
                        marginTop: 40,
                        backgroundColor: '#e6e6e6',
                        paddingVertical: 14,
                        borderRadius: 14,
                        width: screenWidth - 40,
                        alignItems: 'center'
                    }}
                >
                    <Text style={{ color: '#777', fontWeight: '600' }}>Apply offers & pay</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};