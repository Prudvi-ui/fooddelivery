import React, { useState, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Animated, FlatList, Dimensions } from 'react-native';
import { IconButton, MD2Colors, Card, Divider, Provider, Portal, Modal } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import Swiper from 'react-native-swiper';

const Card5 = ({ navigation }) => {
    const { width } = Dimensions.get('window');
    const scrollY = useRef(new Animated.Value(0)).current;
    const iconBackground = scrollY.interpolate({
        inputRange: [0, 100],
        outputRange: [MD2Colors.white, MD2Colors.grey50],
        extrapolate: 'clamp',
    });
    const info = [{ id: 1, title: 'Cashback details', sub1: '• Cashback will be directly credited in your card statement', sub2: '• Credited every month, in your next months card statements.' },
    { id: 2, title: 'Cashback exclusions', sub1: '• Form in any cashback: Rent,Utilities,Fuel,Insurance,Emi,Jwelery,Govt spends, Wallet loads & similar spends', sub2: '• From 5% caskback: Flight,hotel,bookings & others' },
    { id: 3, title: 'Who can apply', sub1: '• Age 21 to 65 years & Income> 25,000/month', sub2: '• Existing HDFC Bank creitcard holders can also apply' },
    { id: 4, title: 'Card fees', sub1: '• joing fee 0 for you', sub2: '• Annual fee 500' },
    { id: 5, title: 'Cashback limits', sub1: '• On 10% Cashback: 1500 per month', sub2: '• On 5% Cashback: 1500 per month' },
    ];

    return (
        <LinearGradient colors={['#4B0082', '#4B0082', MD2Colors.grey100]} locations={[0, 0.1, 0.1]} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
            <Provider>
                <Animated.View style={{ position: 'absolute', top: 40, left: 10, zIndex: 10, backgroundColor: iconBackground, borderRadius: 30 }}>
                    <Animated.View>
                        <IconButton icon="arrow-left" size={20} iconColor={MD2Colors.black} onPress={()=> navigation.goBack()}/>
                    </Animated.View>
                </Animated.View>
                <Animated.ScrollView contentContainerStyle={{ paddingBottom: 50 }} onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })} scrollEventThrottle={16}>
                    <View>
                        <Image
                            source={require('../Images/credit.jpg')}
                            style={{
                                height: 500,
                                width: '100%',
                                marginTop: 50,
                            }}
                        />
                    </View>
                    <Card style={{ backgroundColor: '#fff', borderRadius: 20, marginHorizontal: 10, marginVertical: 10, padding: 20 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icons name="creation" size={24} color={MD2Colors.purple600} style={{ marginRight: 10 }} />
                            <Text style={{ fontWeight: 'bold', fontSize: 16, flex: 1 }}>Flat 10% cashback*</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', borderColor: MD2Colors.grey200, borderWidth: 1, borderRadius: 20, padding: 5 }}>
                                <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Swiggy_Logo_2024.webp' }} style={{ height: 30, width: 90, resizeMode: 'contain' }} />
                            </TouchableOpacity>
                        </View>
                        <Text style={{ marginTop: 10, fontSize: 14, color: MD2Colors.grey700 }}>On Food, Instamart, Dineout!</Text>
                    </Card>
                    <Card style={{ backgroundColor: '#fff', borderRadius: 20, marginHorizontal: 10, marginVertical: 10, padding: 20 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icons name="creation" size={24} color={MD2Colors.purple600} style={{ marginRight: 10 }} />
                            <Text style={{ fontWeight: 'bold', fontSize: 16, flex: 1 }}>Flat 5% cashback*</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', borderColor: MD2Colors.grey200, borderWidth: 1, borderRadius: 20, padding: 5 }}>
                                <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdm3CgUEtKJQfvVFBAKAczdUeoE74Go6eSz4Pad6jqyovL6tnspx8N339AuGLc8Lu2cDQ&usqp=CAU' }} style={{ height: 30, width: 28, marginHorizontal: 2 }} />
                                <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1n3m5h_yeCSMwZWuySJRb8bzZ-m8tDb9my7UWEHe-1JJux8ZGxPdA7yw6WIIPmAYQISg&usqp=CAU' }} style={{ height: 30, width: 28, marginHorizontal: 2 }} />
                                <Image source={{ uri: 'https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940' }} style={{ height: 30, width: 28, marginHorizontal: 2 }} />
                            </TouchableOpacity>
                        </View>
                        <Text style={{ marginTop: 10, fontSize: 14, color: MD2Colors.grey700 }}>On 1000+ online shopping apps</Text>
                    </Card>
                    <Card style={{ backgroundColor: '#fff', borderRadius: 20, marginHorizontal: 10, marginVertical: 10, padding: 20 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icons name="creation" size={24} color={MD2Colors.purple600} style={{ marginRight: 10 }} />
                            <Text style={{ fontWeight: 'bold', fontSize: 16, flex: 1 }}>FREE 3 month Swiggy One</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', borderColor: MD2Colors.grey200, borderWidth: 1, borderRadius: 20, padding: 5 }}>
                                <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL4rC8gpulX1nNpuWpxMDXjgGwx3dsr61QSD_xofi75DBawn8D1zR3HSz2HyWhmF2oAFU&usqp=CAU' }} style={{ height: 30, width: 90, resizeMode: 'contain' }} />
                            </TouchableOpacity>
                        </View>
                        <Text style={{ marginTop: 10, fontSize: 14, color: MD2Colors.grey700 }}>Welcome offer for new users</Text>
                    </Card>
                    <Text style={{ textAlign: 'center', fontSize: 25, fontWeight: 'bold', marginTop: 10 }}>Welcome benefit</Text>
                    <Image source={{ uri: 'https://www.cardexpert.in/wp-content/uploads/2025/02/swiggy-one-membership.jpg' }} style={{ height: 250, width: '100%', marginTop:15}} />
                    <Text style={{ textAlign: 'center', fontSize: 25, fontWeight: 'bold',marginTop:20}}>Cashback details</Text>
                    <View style={{ height: 200, marginTop: 20 }}>
                        <Swiper
                            showsPagination
                            autoplay
                            autoplayTimeout={4}
                            loop
                        >
                            {info.map((item) => (
                                <View key={item.id} style={{ alignItems: 'center', justifyContent: 'center' }}>
                                    <Card style={{ width: width * 0.85, backgroundColor: MD2Colors.white, borderRadius: 20, padding: 15, elevation: 3, height: 160 }}>
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>{item.title}</Text>
                                        <Text style={{ fontSize: 15, color: MD2Colors.grey700 }}>{item.sub1}</Text>
                                        <Text style={{ fontSize: 15, color: MD2Colors.grey700, marginTop: 5 }}>{item.sub2}</Text>
                                    </Card>
                                </View>
                            ))}
                        </Swiper>
                    </View>

                    <Text style={{ fontSize: 13, textAlign: 'center', fontWeight: '500', margin: 12 }}>To view the entire credit product range with other network option, please visit WWW.hdfcbank.com</Text>
                    <View style={{ backgroundColor: 'white', marginTop: 10 }}>
                        <View style={{ marginTop: 70, marginLeft: 25, textAlign: 'left' }}>
                            <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold' }}>Live</Text>
                            <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold', marginBottom: 30 }}>it up!</Text>
                        </View>
                        <Text style={{ color: MD2Colors.grey500, fontSize: 16, marginLeft: 25, marginBottom: 80 }}>Carfted with Love in Begaluru, India</Text>
                    </View>
                </Animated.ScrollView>
            </Provider>
        </LinearGradient>
    );
};
export default Card5;