import React, { useState, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, Animated, FlatList, Dimensions } from 'react-native';
import { IconButton, MD2Colors, Card, Divider, Provider, Portal, Modal } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import Swiper from 'react-native-swiper';
export default function Hdfccreditcard({ navigation }) {
  const { width } = Dimensions.get('window');
  const scrollY = useRef(new Animated.Value(0)).current;
  const iconBackground = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [MD2Colors.white, MD2Colors.grey50],
    extrapolate: 'clamp',
  });
  const Data = [{ id: 1, cmt: '"I used my Swiggy card cashback to have a free pizza with my friends!"', name: 'Nidhi,Bengaluru', save: 'Saved 1870 last month' },
  { id: 2, cmt: '"Got 3000+ cashback in just moths. making this fav credit card!"', name: 'Rakshit,Indore', save: 'Saved 3210 in 3 months' },
  { id: 3, cmt: '"Extra 10% cashback on all my grocery- where else can i get this!"?', name: 'Ananya,Pune', save: 'saved 5760 in a 6 months' },
  { id: 4, cmt: '"Not just on Swiggy, I also use it on Ola,Nykaa & Amazon where I get 5% back!"', name: 'Aparna.Lucknow', save: 'Saved 5200 in 4 months' },
  { id: 5, cmt: '"For a foodie like me, getting extra 10% whenever I order or dining out is so yum!"', name: 'Pranab, Kolkata', save: 'Saved 2190 in 3months' },
  ];
  const info = [{ id: 1, title: 'Cashback details', sub1: '• Cashback will be directly credited in your card statement', sub2: '• Credited every month, in your next months card statements.' },
  { id: 2, title: 'Cashback exclusions', sub1: '• Form in any cashback: Rent,Utilities,Fuel,Insurance,Emi,Jwelery,Govt spends, Wallet loads & similar spends', sub2: '• From 5% caskback: Flight,hotel,bookings & others' },
  { id: 3, title: 'Who can apply', sub1: '• Age 21 to 65 years & Income> 25,000/month', sub2: '• Existing HDFC Bank creitcard holders can also apply' },
  { id: 4, title: 'Card fees', sub1: '• joing fee 0 for you', sub2: '• Annual fee 500' },
  { id: 5, title: 'Cashback limits', sub1: '• On 10% Cashback: 1500 per month', sub2: '• On 5% Cashback: 1500 per month' },
  ];
  const renderitem = ({ item }) => {
    return (
      <Card style={{ width: 285, margin: 10, marginTop: 10, backgroundColor: MD2Colors.white, borderRadius: 20, height: 180 }}>
        <Text style={{ fontSize: 18, margin: 10, fontStyle: 'italic', margin: 10 }}>{item.cmt}</Text>
        <Divider style={{ height: 1 }} />
        <Text style={{ fontSize: 15, marginTop: 15, margin: 10 }}>{item.name}</Text>
        <View style={{ flexDirection: 'row', backgroundColor: MD2Colors.green50, borderRadius: 5, width: 250, marginLeft: 13, height: 30, borderWidth: 0.1 }}>
          <Icons name='creation' size={20} color={MD2Colors.green500} />
          <Text style={{ fontWeight: 'bold', fontSize: 16, color: MD2Colors.green500, left: 10 }}>{item.save}</Text>
        </View>
      </Card>
    );
  };
  return (
    <LinearGradient colors={['#4B0082', '#4B0082', MD2Colors.grey100]} locations={[0, 0.1, 0.1]} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
      <Provider>
        <Animated.View style={{ position: 'absolute', top: 40, left: 10, zIndex: 10, backgroundColor: iconBackground, borderRadius: 30 }}>
          <Animated.View>
            <IconButton icon="arrow-left" size={20} iconColor={MD2Colors.black} onPress={() => navigation.goBack()} />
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
          <View style={{ backgroundColor: '#fff', borderRadius: 40, padding: 50, marginBottom: 30, bottom: 50, margin: 10 }}>
            <View style={{ flexDirection: 'row' }}>
              <Icons name='creation' size={24} color={MD2Colors.purple600} style={{ right: 30 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 16, right: 22 }}>Flat 10% cashback*</Text>
              <TouchableOpacity style={{ alignSelf: 'flex-end', right: 20, borderColor: MD2Colors.grey200, borderWidth: 1, borderRadius: 20, padding: 5, flexDirection: 'row', width: 100, marginLeft: 75 }}>
                <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Swiggy_Logo_2024.webp' }} style={{ height: 30, width: 89 }} />
              </TouchableOpacity>
            </View>
            <Text style={{ marginBottom: 10 }}>On Food, Instamart, Dineout!</Text>
            <Divider style={{ height: 0.9, width: 320 }} />
            <View style={{ flexDirection: 'row', top: 10 }}>
              <Icons name='creation' size={24} color={MD2Colors.purple600} style={{ right: 30 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 16, right: 22 }}>Flat 5% cashback*</Text>
              <TouchableOpacity style={{ alignSelf: 'flex-end', right: 20, borderColor: MD2Colors.grey200, borderWidth: 1, borderRadius: 20, padding: 5, flexDirection: 'row', width: 100, marginLeft: 82 }}>
                <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdm3CgUEtKJQfvVFBAKAczdUeoE74Go6eSz4Pad6jqyovL6tnspx8N339AuGLc8Lu2cDQ&usqp=CAU' }} style={{ height: 30, width: 28 }} />
                <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1n3m5h_yeCSMwZWuySJRb8bzZ-m8tDb9my7UWEHe-1JJux8ZGxPdA7yw6WIIPmAYQISg&usqp=CAU' }} style={{ height: 30, width: 28 }} />
                <Image source={{ uri: 'https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940' }} style={{ height: 30, width: 28 }} />
              </TouchableOpacity>
            </View>
            <Text style={{ marginBottom: 20, top: 10 }}>On 1000+ online shopping apps</Text>
            <Divider style={{ height: 0.9, width: 320 }} />
            <View style={{ flexDirection: 'row', top: 10 }}>
              <Icons name='creation' size={24} color={MD2Colors.purple600} style={{ right: 30 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 16, right: 22 }}>FREE 3 month Swiggy One</Text>
              <TouchableOpacity style={{ alignSelf: 'flex-end', right: 20, borderColor: MD2Colors.grey200, borderWidth: 1, borderRadius: 20, padding: 5, flexDirection: 'row', width: 100, marginLeft: 25 }}>
                <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL4rC8gpulX1nNpuWpxMDXjgGwx3dsr61QSD_xofi75DBawn8D1zR3HSz2HyWhmF2oAFU&usqp=CAU' }} style={{ height: 30, width: 89 }} />
              </TouchableOpacity>
            </View>
            <Text style={{ marginBottom: 30, top: 10 }}>Welcome benefit redeemable upon card activation</Text>
            <TouchableOpacity style={{ alignSelf: 'center' }} onPress={()=> navigation.navigate('Card5')}>
              <Text style={{ fontSize: 17, fontWeight: 'bold', color: MD2Colors.orange700 }}>Know more{'>'}</Text>
            </TouchableOpacity>
          </View>
          <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 5, marginBottom: 50, bottom: 50, margin: 10 }}>
            <View style={{ flexDirection: 'row' }}>
              <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlM7DV4a0eQFW6RAna4lo5lT1qsZsdtDcxiJgcDBHB79eyCotvU1v5nUxKjw82ps5Nr14&usqp=CAU' }} style={{ height: 80, width: 50 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 16, marginLeft: 20, top: 12 }}>Celebrate in style</Text>
            </View>
            <Text style={{ marginLeft: 70, bottom: 40, fontSize: 16 }}>Get 10% extra discount upto 500 on your birthday!</Text>
          </View>
          <View style={{ backgroundColor: '#fff', borderRadius: 20, padding: 5, bottom: 70, margin: 10 }}>
            <View style={{ flexDirection: 'row' }}>
              <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-MfovapJrpegsfDVqr4H9vBHJsLveEYcOPHs0aLmctnzoh-Q_2hJPqR1QmLTkeUzipjI&usqp=CAU' }} style={{ height: 80, width: 50 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 16, marginLeft: 20, top: 12 }}>Golf access</Text>
            </View>
            <Text style={{ marginLeft: 70, bottom: 40, fontSize: 16 }}>To courses across the globe & 12 free lessons/ year</Text>
          </View>
          <TouchableOpacity style={{ alignSelf: 'center', bottom: 60 }}>
            <Text style={{ fontSize: 17, fontWeight: 'bold', color: MD2Colors.orange900 }}>See all Mastercard benefits{'>'}</Text>
          </TouchableOpacity>
          <View style={{ backgroundColor: '#fff', padding: 30, bottom: 70, marginTop: 25 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 22, alignSelf: 'center', marginTop: 10 }}>What card holders are saying</Text>
            <FlatList data={Data} renderItem={renderitem} keyExtractor={(item) => item.id.toString()} horizontal={true} />
            <View style={{ flexDirection: 'row', backgroundColor: MD2Colors.green50, borderRadius: 15, width: 340, height: 50, borderWidth: 1, borderColor: MD2Colors.green500, marginTop: 20 }}>
              <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm1APNhVNgYVtbYMwiYUhxUE2KgNDjdpKiG2XpS4l88UOcjzxA6ecc2lu1Eq-TEYdCiyU&usqp=CAU' }} style={{ height: 30, width: 45, top: 10 }} />
              <Text style={{ fontWeight: '500', fontSize: 17, marginRight: 100 }}>Find out how much you can save with this card</Text>
              <IconButton icon={"chevron-right"} size={30} iconColor={MD2Colors.grey700} style={{ right: 100 }} />
            </View>
          </View>
          <Text style={{ textAlign: 'center', fontSize: 25, fontWeight: 'bold', bottom: 15 }}>Key details</Text>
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
          <TouchableOpacity onPress={() => navigation.navigate('Swiggyhdfccreditfeatures')}>
            <Text style={{ fontSize: 17, fontWeight: 'bold', color: MD2Colors.orange700, textAlign: 'center' }}>View all details{'>'}</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 13, textAlign: 'center', fontWeight: '500', margin: 12 }}>To view the entire credit product range with other network option, please visit WWW.hdfcbank.com</Text>
          <View style={{ backgroundColor: 'white', marginTop: 10 }}>
            <View style={{ marginTop:70, marginLeft: 25, textAlign: 'left' }}>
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