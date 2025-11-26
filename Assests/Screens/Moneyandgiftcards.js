import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { IconButton, MD2Colors, Divider, Card } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Moneyandgiftcards({ navigation }) {

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, backgroundColor: '#f8f8f8' }}>
                <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, height: 120, justifyContent: 'space-between' }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} right={10} top={5} onPress={() => navigation.goBack()} />
                    <Text style={{ fontSize: 18, fontWeight: '500', flex: 1, marginRight: 10, right: 16, top: 5 }}>Swiggy Money</Text>
                    <View style={{ flexDirection: 'column', alignItems: 'flex-end' }}>
                        <Text style={{ fontSize: 13, color: '#888', right: 10, top: 5 }}>powered by</Text>
                        <Image source={{ uri: 'https://w7.pngwing.com/pngs/93/992/png-transparent-razorpay-logo-tech-companies-thumbnail.png' }} style={{ width: 90, height:30, resizeMode: 'contain', marginTop: 7 }} />
                    </View>
                </View>

                <View style={{ backgroundColor: '#1db954', borderRadius: 16, padding: 20, marginBottom: 20, position: 'relative', overflow: 'hidden', marginTop:30,margin:10}}>
                    <Text style={{ color: '#fff', fontSize: 16 }}>Available Balance</Text>
                    <Text style={{ color: '#fff', fontSize: 32, fontWeight: 'bold', marginTop: 8 }}>₹0</Text>
                    <Text style={{ color: '#e0f2f1', fontSize: 14, marginTop: 10 }}>Swiggy money can be used for all your orders across categories (Food, Instamart, Dineout & more)</Text>
                    <Image
                        source={require('../Images/money.png')} style={{ width: 70, height: 70, position: 'absolute', right: 20, top: 20, opacity: 0.8 }} />
                </View>
                <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2, marginTop: 5, flexDirection: 'row', alignItems: 'center' ,margin:10}}>
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Share love through e-gift vouchers!</Text>
                        <Text style={{ fontSize: 14, color: '#666', marginVertical: 4 }}>Celebrate special occasions with your loved ones with e-gift vouchers.</Text>
                        <TouchableOpacity onPress={()=> navigation.navigate('Swiggygiftvoucher')}>
                           <Text style={{ color: '#f1582b', fontWeight: 'bold' }}>Buy a gift voucher</Text>
                        </TouchableOpacity>
                    </View>
                    <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV_SJWVpGMNMCwjVQKIXsD0G_Mib0elkLFlzMJao1Ab2dX258Obc-ddaWKZJ5IHvConNw&usqp=CAU' }} style={{ width: 60, height: 60 }} />
                </View>
                <View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2, marginTop: 15, flexDirection: 'row', alignItems: 'center',margin:10}}>
                    <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmSam1Hpu9Xh6B-zsP0UJKwWoydx3uepAqjmDfZL854dy6fH_lpfZmNyjt1mQiLXfe1hU&usqp=CAU' }} style={{ width: 40, height: 40, marginRight: 12 }} />
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>Major update alert!</Text>
                        <Text style={{ fontSize: 14, color: '#666', marginTop: 4 }}>Swiggy HDFC Bank Credit Card cashback will now credit directly in the statement.</Text>
                    </View>
                </View>
                <Text style={{textAlign:'center',color:MD2Colors.grey400,fontSize:18,marginTop:110}}>You don't have any recent transcations</Text>
                <View style={{flexDirection:'row',alignSelf:'center',gap:100,marginTop:10}}>
                  <TouchableOpacity onPress={()=>navigation.navigate('Howitworks')}>
                    <Text style={{color:MD2Colors.orange700}}>How it works</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={()=> navigation.navigate('Swiggymoneyfaqs')}>
                    <Text style={{color:MD2Colors.orange700}}>All FAQs</Text>
                  </TouchableOpacity>
                </View>
            </ScrollView>
            <TouchableOpacity style={{ backgroundColor: '#28a745', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 45, margin: 15, bottom: 10 }} onPress={()=>navigation.navigate('Moneyaddbalance')}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Add Balance</Text>
            </TouchableOpacity>
            <View style={{ alignItems: 'center',bottom:10}}>
                <Text style={{ fontSize: 14, bottom: 15 }}>
                    Have a gift voucher?{' '}
                    <TouchableOpacity onPress={()=>navigation.navigate('Swiggymoneyredeemnow')}>
                       <Text style={{ color: '#28a745', fontWeight: 'bold',top:5}}>Redeem Now</Text>
                    </TouchableOpacity>
                </Text>
            </View>
        </View>
    );
};
