import React, { useState,useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList,Image,Animated,Button} from 'react-native';
import { IconButton, MD2Colors, Card, Divider,Provider,Portal,Modal} from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
export default function Buyone({navigation}) {
  const scrollY = useRef(new Animated.Value(0)).current;
  const [visible, setVisible] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const iconBackground = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: ['#FF7F50', '#FFFFFF'],
    extrapolate: 'clamp',
  });

  const iconColor = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: ['#B0BEC5', '#FFFFFF'],
    extrapolate: 'clamp',
  });
  const screenBackgroundColor = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: ['#FF7F50', '#FFFFFF'], // Starting with gradient colors and transitioning to white
    extrapolate: 'clamp',
  });

  const Data = [{ id: 1, name1: '3 Months Audible', name2: 'Premium Plus >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStqcL2sxn-9OeyZzjIYNgBHOl8l5wcfFgZ6w&s',link:'Audiblemembership'},
  { id: 2, name1: 'Invest 1750,', name2: 'Redeem 2000 >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsyNz2GqIbDdTh3MkSk9qq8K3Jkw7IW2-4HQ&s',link:'Multiplmembership'},
  { id: 3, name1: 'Get 150 off on', name2: 'membership >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXj35z_Ed3YSqyD6b5DDnFqy0Ua55O6eIyqA&s',link:'Amazonmembership'},
  { id: 4, name1: 'Buy digital gold &', name2: 'get silver free >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIyP0eiQIAKNcYa2PfEKFNzHt5Az7emapn0A&s',link:'Gullakmembership'},
  { id: 5, name1: 'Get free 2 months', name2: 'Youtube premium >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmgsgUKKHyGdPSy4Rb2UDHDJft1TFgza4-MQ&s',link:'Youtubemembership'},
  { id: 6, name1: 'Flat 666 off', name2: 'per passenger >', imgUrl: 'https://img-cdn.thepublive.com/fit-in/640x430/filters:format(webp)/entrackr/media/media_files/2025/02/11/HmBVvvI7dzkWg5WfkszH.png',link:'Yatramembership'},
  { id: 7, name1: 'Enjoy flat 200 off', name2: 'on your order >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAIa7FWFnQSWWMBU3QSuGLTm77h-o0_bJFQEmPkx31_eudAUn1-rOrsuKEuFYFUcLSa-E&usqp=CAU',link:'Foxtalemembership'},
  { id: 8, name1: 'Flat 7.5% off on', name2: 'home appliances >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEXxnS-rRape0wWJI3ORzcGav_1Xfr9oki7A&s',link:'Cromamembership'},
  { id: 9, name1: 'Free 1 year Lenskart', name2: 'Gold Max >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1Tj5Ve5K-_vWMJvOY1FS5f1QvjvGwyxqxXQ&s',link:'Lenskartmembership'},
  { id: 10, name1: 'Get EXTRA 20% off', name2: 'on Toys & more >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaGpqmlqHuojG3kT8e0exp_3ff54CYstIZ6w&s',link:'Hamleysmembership'},
  { id: 11, name1: 'Get 3 months', name2: 'subscription for 1 >', imgUrl: 'https://www.clearias.com/up/the-hindu-special-offer.png',link:'Thehindumembership'},
  { id: 12, name1: 'Get 500 off', name2: '& Free Massage >', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtOX5Nmn2DlKZHzlVGWGttt6DQrkMABlYwLA&s',link:'Lakmemembership'},
  ];
  const faqData = [
    {
      question: 'Is there a limit on the number of devices I can use Swiggy One on?',
      answer: 'Yes. Swiggy One membership can be used only on 2 devices at a time from 8th Feb onwards.Swiggy One memberships are priced for invididual and persinal usagr. Having a 2 device limit helps us curb disproportionate usage of benefits and ensures the sustainability of the pricing we offer to all our consumers.',
    },
    {
      question: 'Is there a minimum bill value to avail Swiggy One Pre-Book offers on Dineout?',
      answer: 'No, there is no minimum bill value required to avail Swiggy One Pre-Book offers on Dineout pre-book restaurants.',
    },
    {
      question: 'What all charges will be covered under free delivery?',
      answer: 'Free delivery covers all delivery charges such as delivery fee, late night surcharge & surge fee, which may apply when there is high demand, bad weather, or on special occasions.',
    },
    {
      question: 'Is there a limit on free deliveries or extra discounts?',
      answer: 'With swiggy One, you enjoy unlimited free deliveries on food orders and Instamart orders. Additionally, you can avail pre-book deals at select Dineout restaurants. Plus, you receive extra discounts on food delivery and Genie, on top of other regular offers.',
    },
  ];
  const renderitem = ({ item }) => {
    return (
      <Card style={{ width: 150, margin: 10, marginTop: 10, backgroundColor: MD2Colors.white, borderRadius: 20 }} onPress={()=>navigation.navigate(item.link)}>
        <Card.Cover style={{ height: 150 }} source={{ uri: item.imgUrl }} />
        <Card.Title title={item.name1} titleStyle={{ alignSelf: "center", fontSize: 15, fontWeight: 'bold' }} subtitle={item.name2} subtitleStyle={{ alignSelf: 'center', fontSize: 16, fontWeight: 'bold' }} />
      </Card>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
    <Provider>
      <Animated.View style={{position: 'absolute',top: 40,left:10,zIndex: 10,backgroundColor: iconBackground,borderRadius: 30}}>
        <Animated.View>
          <IconButton icon="arrow-left" size={27} iconColor={MD2Colors.grey600} onPress={()=>navigation.goBack()}/>
        </Animated.View>
        </Animated.View>
          {/* Scrollable Content */}
        <Animated.ScrollView contentContainerStyle={{ paddingBottom:50}} onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }],{ useNativeDriver: false } )} scrollEventThrottle={16}>
           {/* Gradient Header */}
        <LinearGradient colors={[MD2Colors.orange500, MD2Colors.pink500]} style={{width: '100%',height: 180,paddingTop: 40,paddingHorizontal: 15,justifyContent: 'center'}} start={{ x: 0, y: 0 }} end={{ x: 0.7, y: 0 }}>
            <View style={{ alignItems: 'center', top: 10 }}>
              <Text style={{ color: MD2Colors.white, fontSize: 50, fontWeight: 'bold' }}>one</Text>
              <Text style={{ color: MD2Colors.white, fontSize: 18 }}>Unlimited Benefits and Savings</Text>
            </View>
        </LinearGradient>
        <Card style={{backgroundColor:MD2Colors.white,borderRadius:0}}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ margin: 10, fontSize: 17 }}>ONE BENEFITS </Text>
            <View style={{ backgroundColor:MD2Colors.grey500,flex: 1, height: 1,top:20}} />
          </View>
          <Card style={{ width: '90%', margin: 20, marginTop: 30, height: 75, backgroundColor: '#fef5e3', borderRadius: 18 }}>
            <Card.Content style={{ paddingBottom: 0, flexDirection: 'row' }}>
              <Image source={{ uri: 'https://cdn1.iconfinder.com/data/icons/finance-essentials-vol-01-2/44/indian-rupee-inr-currency-512.png' }} style={{ height: 35, width: 35, top: 7 }} />
              <Text style={{ fontSize: 17, marginBottom: 8, left: 6 }}>Most customers like you save over 400/ month with One membership!</Text>
            </Card.Content>
          </Card>
          <Card style={{ width: '90%', margin: 20, backgroundColor: MD2Colors.white }}>
            <Card.Content style={{ paddingBottom: 0 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.orange600, marginBottom: 8 }}>Food</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 7 }}>Unlimited free deliveries</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>on all restaurants up to 7km,</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>on orders above 199</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>Up to 30% extra discounts</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>over & above other offers</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>No surge fee, ever!</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>during peak hours or holidays</Text>
            </Card.Content>
            <Card.Cover style={{ height: 75, width: 75, marginLeft: 270, borderRadius: 60, backgroundColor: MD2Colors.orange50, padding: 10, bottom: 60 }} source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn9mXQI4kdY2vFZJsHEmgOtbmhYwr_C5kqzg&s' }} />
            <Divider />
            <Card.Content style={{ paddingBottom: 0 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.red900, marginTop: 18 }}>Instamart</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 13 }}>Unlimited free deliveries</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>on all orders above 199</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 20 }}>No surge fee, ever!</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>during peak hours or holidays</Text>
            </Card.Content>
            <Card.Cover style={{ height: 75, width: 75, marginLeft: 270, borderRadius: 60, backgroundColor: MD2Colors.red50, padding: 10, bottom: 60 }} source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2JgYzk6Pa7MwguIOysm_3iHcJdu0DWqc4Tw&s' }} />
            <Divider />
            <Card.Content style={{ paddingBottom: 0 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.orange900, marginTop: 18 }}>Dineout</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 13 }}>Exclusive Pre-book offers</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>Up to 50% off on top</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>restaurants</Text>
            </Card.Content>
            <Card.Cover style={{ height: 75, width: 75, marginLeft: 270, borderRadius: 60, backgroundColor: '#eadbcf', padding: 10, bottom: 60 }} source={{ uri: 'https://media.istockphoto.com/id/1090241476/vector/vector-illustration-of-table-in-restaurant-with-bottle-and-glasses-of-wine-reserved-table-in.jpg?s=612x612&w=0&k=20&c=YcZMXos-0qwXlY5noBy2G-pTsTMZ2T24ZihOeN0e6yc=' }} />
            <Divider />
            <Card.Content style={{ paddingBottom: 0 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.purple700, marginTop: 18 }}>Genie</Text>
              <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 13 }}>Flat 5% off</Text>
              <Text style={{ fontSize: 17, color: MD2Colors.grey500 }}>on delivery fee for al orders</Text>
            </Card.Content>
            <Card.Cover style={{ height: 75, width: 75, marginLeft: 270, borderRadius: 60, backgroundColor: MD2Colors.purple50, padding: 10, bottom: 60 }} source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_BWtXkhjoJNtxPVY5VG4BFJ5wpdyckcl20981z9Uqpi-kL1l1cWFVyVM7-zQb8Km1Ixg&usqp=CAU' }} />
          </Card>
          <View style={{ flexDirection: 'row'}}>
            <Text style={{ margin: 10, fontSize: 17 }}>ONE PRIVILEGES </Text>
            <View style={{ backgroundColor:MD2Colors.grey500,flex: 1, height: 1,top:20}} />
            <TouchableOpacity style={{ borderRadius: 22, overflow: 'hidden' }} onPress={()=>navigation.navigate('Ourprivilegesviewall')}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 17, fontWeight: 'bold', color: MD2Colors.red400, width: 60, height: 36, lineHeight: 36, top: 7, marginLeft: 15 }}>View all </Text>
                <Icons name="chevron-right" size={25} color={MD2Colors.red400} style={{ top: 12 }} />
              </View>
            </TouchableOpacity>
          </View>
          <FlatList data={Data} renderItem={renderitem} keyExtractor={(item) => item.id.toString()} horizontal={true} />
          <Image source={require('../Images/dineoutimg.jpg')} style={{ width: '100%', height: 260, marginTop: 40 }} resizeMode="cover" />
          <View style={{ flexDirection: 'row', marginTop: 15 }}>
            <Text style={{ margin: 10, fontSize: 17 }}>HAVE A COUPON CODE?</Text>
            <View style={{ backgroundColor:MD2Colors.grey500,flex: 1, height: 1,top:20}} />
          </View>
          <Card style={{ width: '90%', margin: 20, marginTop: 30, height: 120, backgroundColor: MD2Colors.white, borderRadius: 18 }}>
            <Card.Content style={{ paddingBottom: 0 }}>
              <Text style={{ fontSize: 18, marginBottom: 8, left: 6, fontWeight: 'bold' }}>Redeem Swiggy One</Text>
              <Text style={{ fontSize: 18, left: 6, fontWeight: 'bold', bottom: 10 }}>Membership Coupon</Text>
              <TouchableOpacity style={{ borderRadius: 5, overflow: 'hidden', backgroundColor: MD2Colors.orange200, width: '43%', height: 35 }} onPress={()=>navigation.navigate('Redeemnowpage')}>
                <View style={{ flexDirection: 'row' }}>
                  <Text style={{ fontSize: 17, fontWeight: 'bold', color: MD2Colors.red400, lineHeight: 36, marginLeft: 15 }}>Redeem now </Text>
                  <IconButton icon="chevron-right" size={25} iconColor={MD2Colors.red400} style={{ right: 15, bottom: 7 }} />
                </View>
              </TouchableOpacity>
              <Image source={{ uri: 'https://static.vecteezy.com/system/resources/previews/012/872/334/non_2x/discount-coupon-3d-png.png' }} style={{ height: 100, width: 80, backgroundColor: MD2Colors.orange100, borderRadius: 50, padding: 50, marginLeft: 230, bottom: 100 }} />
            </Card.Content>
          </Card>
          <Text style={{ fontSize: 25, fontWeight: 'bold',margin:15}}>FAQs</Text>
          <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
              {faqData.map((item, index) => (
                <View key={index} style={{ marginBottom: 10 }}>
                  <View style={{flexDirection: 'row',justifyContent: 'space-between',alignItems: 'center'}}>
                    <Text style={{ fontWeight:'500',fontSize:15,flex: 1 }}>{item.question}</Text>
                    <IconButton icon={expandedIndex === index ? 'chevron-up' : 'chevron-down'} iconColor={MD2Colors.orange500}  onPress={() => setExpandedIndex(expandedIndex === index ? null : index)}/>
                  </View>
                  {expandedIndex === index && (
                    <Text style={{ marginTop: 5,color:'grey'}}>{item.answer}</Text>
                  )}
                  <Divider style={{ marginVertical: 10 }} />
                </View>
              ))}
          </View>
        </Card>
          <View>
            <Text style={{ color: MD2Colors.grey500, fontSize: 85, fontWeight: 'bold' }}>Live</Text>
            <Text style={{ color: MD2Colors.grey500, fontSize: 85, fontWeight: 'bold', marginBottom: 30 }}>it up!</Text>
          </View>
          <Text style={{ color: MD2Colors.grey500, fontSize: 16, marginBottom: 80 }}>Carfted with Love in Bengaluru, India</Text>
        </Animated.ScrollView>
        <Portal>
        <View style={{position: 'absolute',bottom: 0,width: '100%',backgroundColor:MD2Colors.white,alignItems: 'center',paddingVertical: 15}}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Text style={{ fontSize: 20 }}>🎁</Text>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color:MD2Colors.orange700}}>LIMITED TIME DISCOUNT</Text>
            <Text style={{ fontSize: 20 }}>🎁</Text>
          </View>
          <TouchableOpacity style={{width:'100%',paddingLeft:27}} onPress={() => navigation.navigate('Paymentbuyone')}>
            <LinearGradient colors={[MD2Colors.orange500,MD2Colors.pink500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{padding: 10,marginTop: 10,borderRadius: 20,width: '95%',alignItems: 'center'}}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white' }}>Buy One at ₹25</Text>
              <Text style={{ fontSize: 14, color: 'white', marginTop: 5 }}>for 3 months (GST will apply)</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </Portal>
      </Provider>
      </View>
  );
};