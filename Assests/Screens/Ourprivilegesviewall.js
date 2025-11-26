import React, { useState,useRef,useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList,Image,Animated,Button} from 'react-native';
import { IconButton, MD2Colors, Card, Divider,Provider,Portal,Modal} from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
export default function Ourprivilegesviewall({navigation}) {
    const scrollY = useRef(new Animated.Value(0)).current;
    const carouselRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);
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
      const Data=[  
        { id: 1, name1: 'Get free 2 months', name2: ' of Youtube premium ', imgUrl:'https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/09/youtube-on-tv.jpg',link:'Youtubemembership1'},
        { id: 2, name1: 'Flat 666 off', name2: 'per passenger ', imgUrl: 'https://im.rediff.com/getahead/2018/apr/23travel.jpg?w=450&h=450',link:'Yatramembership1'},
        { id: 3, name1: 'Get EXTRA 20% off', name2: 'on Toys & more ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8QXr7-G_oBot_w68Iyc5Kt3H9RQA3i_jyfQ&s',link:'Hamleysmembership1'},
        { id: 4, name1: 'Get 150 off on', name2: 'on prime membership ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4E2tU53aQwnFfctHFywSxf_bhcQVw0Zwp37Rj1YmLdaMA_uAWFZ5lFvMGZoK30zZoJT8&usqp=CAU',link:'Amazonmembership1'},
    ];
    const Cards = [
        { id: 1, name1: 'Free De-stress Massage & 500 off', name2: 'on 1500 Bill Value', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1sFZJ4-dBT5DOzSELp4txIBU-DF0OPiRhLq9OJBg5r7Dw4aRUzcK3p5G8BRm4jNGco6c&usqp=CAU',link:'Lakmemembership1'},
        { id: 2, name1: 'Get 3 gms Silver FREE', name2: 'foe every 1 gm of digital gold purchase ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSKUfZ50wjB9KcYTKutmegmij3_fl8hFgkuG6TXMc1yI6EozJ862eI86SLEfbWGxHMMM0&usqp=CAU',link:'Gullakmembership1'},
        { id: 3, name1: 'Enjoy flat 200 off', name2: 'on your order ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYaWTwdrjfrQQEOYIcMboh9mrQEpCvGgEgCtdEgGlE2IRHQj7CzngjL21uV3eD7MtTnHA&usqp=CAU',link:'Foxtalemembership1'},
        { id: 4, name1: 'Get EXTRA 20% off on Toys & more', name2: 'No minimum order value', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9YvOC89MBnoa164Tmgeno1761z71dr7C3ZA&s',link:'Hamleysmembership1'},
        { id: 5, name1: 'Get Free 1 year Lenskart', name2: 'Gold Max ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEAMz0YSFpdnS1u_j-eF7IC4cJ3F3jyL2E4Rn0kQHCrALenq8UY9a348pwfFhn0Zu66cs&usqp=CAU',link:'Lenskartmembership1'},
        { id: 6, name1: '3 Months Audible', name2: 'Premium Plus ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV_eadCdoBSoJsnj-5t0OnVdFU8Ow5_jCSBJvWHvg_OTYdCgUtJB0lWjb1ANg67uzOd_M&usqp=CAU',link:'Audiblemembership1'},
        { id: 7, name1: 'Get free 2 months', name2: 'Youtube premium ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTgdY0ETbiymYKj0MuEC3Xg09Zmy8Y0QQXdQ&s',link:'Youtubemembership1'},
        { id: 8, name1: 'Flat 666 off', name2: 'per passenger on domestic flight booking', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRile5fjbR0HY0hUoP2g2AkEsbiu8hgB5LgjkmEEbLf1oiHaMR2ylP2_66eVMC6K2GZeqc&usqp=CAU',link:'Yatramembership1'},
        { id: 9, name1: 'Flat 7.5% off on', name2: 'home appliances ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVYjJie9YQJ_JUpwv5j847Dn5ix8nuRvJt-Q&s',link:'Cromamembership1'},
        { id: 10, name1: 'Get 150 off on', name2: 'on Amazon Prime membership ', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvR8C0yBzJSiEF-uvkZZgUwVojZJ8HkX8r8g&s',link:'Amazonmembership1'},
        { id: 11, name1: 'Get EXTRA 32% + up to 50% off', name2: 'No mininimum order value', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKgKt-wRdE8NYWIPsad4PN1Jg5T6jYITEYlJgIH5FUFJq4489VQJAVMqnAhGqs4Wh-exI&usqp=CAU',link:'Pumamembership'},
        { id: 12, name1: 'Invest 1750,Redeem 2000', name2: 'Directly as Swiggy Money', imgUrl: 'https://media.licdn.com/dms/image/v2/D561FAQGcre03n8fFrQ/feedshare-document-images_800/B56ZY.cO53H0Ag-/1/1744804312699?e=1746057600&v=beta&t=z4LpLvCnYyCaTJkUyzZHHh8bcWbqWxoG-QBGaMgZO6s',link:'Multiplmembership1'},
        { id: 13, name1: 'Get 3 months subscription for just 1/-', name2: 'Enjoy access', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9bDPcYyddjX43w0kR_EaO6lKxoFRhal30C3m2mGPDE8PulJqhvvJzBwh-BngE0Eb9HyA&usqp=CAU',link:'Thehindumembership1'},
        ];
    useEffect(() => {
        const interval = setInterval(() => {
          let nextIndex = currentIndex + 1;
          if (nextIndex >= Data.length) nextIndex = 0;
      
          carouselRef.current?.scrollToIndex({ index: nextIndex, animated: true });
          setCurrentIndex(nextIndex);
        }, 3000); // scroll every 3 seconds
      
        return () => clearInterval(interval); // cleanup
    }, [currentIndex]);

    const renderCard = ({ item }) => (
        <Card style={{ width: 320,height:270,margin: 10, backgroundColor: MD2Colors.white, borderRadius: 20}}>
            <Card.Cover source={{ uri: item.imgUrl }} style={{borderTopLeftRadius:15,borderTopRightRadius:15,borderBottomLeftRadius:0,borderBottomRightRadius:0,height:190,padding:3,backgroundColor:MD2Colors.white}}/>
            <Card.Title title={item.name1} titleStyle={{ alignSelf: "flex-start", fontSize: 15, fontWeight: 'bold' }} subtitle={item.name2} subtitleStyle={{ alignSelf:'flex-start', fontSize: 16,color:MD2Colors.grey600 }} />
            <TouchableOpacity style={{borderRadius:10,borderWidth:1,width:'30%',padding:5,alignSelf:'flex-end',bottom:40,marginRight:20}} onPress={()=>navigation.navigate(item.link)}>
                <Text style={{fontWeight:'600'}}>Know more</Text>
            </TouchableOpacity>
        </Card>
      );    
      const renderitem = ({ item }) => (
        <Card style={{ width: 180,height:300,margin: 10, backgroundColor: MD2Colors.white, borderRadius: 20}}>
            <Card.Cover source={{ uri: item.imgUrl }} style={{borderTopLeftRadius:15,borderTopRightRadius:15,borderBottomLeftRadius:0,borderBottomRightRadius:0,height:150,padding:3,backgroundColor:MD2Colors.white}}/>
            <Card.Title title={item.name1} titleStyle={{ alignSelf: "center", fontSize: 15, fontWeight: 'bold',top:20}} subtitle={item.name2} subtitleStyle={{ alignSelf:'center', fontSize: 16,color:MD2Colors.grey600,top:20}} />
            <Divider style={{top:17,margin:15}}/>
            <TouchableOpacity style={{alignSelf:'center',padding:5,top:15}} onPress={()=>navigation.navigate(item.link)}>
                <Text style={{fontWeight:'600'}}>Know more{'>'}</Text>
            </TouchableOpacity>
        </Card>
      );    
    return(
      <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
          <Provider>
            <Animated.View style={{position: 'absolute',top: 40,left:10,zIndex: 10,backgroundColor: iconBackground,borderRadius: 30}}>
              <Animated.View>
                <IconButton icon="arrow-left" size={27} iconColor={MD2Colors.grey600} onPress={()=>navigation.goBack()}/>
              </Animated.View>
              </Animated.View>
                {/* Scrollable Content */}
            <Animated.ScrollView contentContainerStyle={{ paddingBottom:50,flexGrow:1}} onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }],{ useNativeDriver: false } )} scrollEventThrottle={16}>
                 {/* Gradient Header */}
              <LinearGradient colors={[MD2Colors.orange500, MD2Colors.pink500]} style={{width: '100%',height: 200,paddingTop: 40,paddingHorizontal: 15,justifyContent: 'center'}} start={{ x: 0, y: 1 }} end={{ x: 0, y: 0 }}>
                  <View style={{ alignItems: 'center'}}>
                    <Text style={{ color: MD2Colors.white, fontSize: 45, fontWeight: 'bold',top:10}}>one</Text>
                    <Text style={{ color: MD2Colors.white, fontSize: 45, fontWeight: 'bold'}}>Privileges</Text>
                    <Text style={{ color: MD2Colors.white, fontSize: 17 ,marginBottom:50}}>your gateway to exclusive offers</Text>
                  </View>
              </LinearGradient>
             <View style={{backgroundColor:MD2Colors.white}}>
              <View style={{ flexDirection: 'row',margin:10}}>
                <Text style={{ margin: 10, fontSize: 16 }}>FEATURED FOR YOU</Text>
                <View style={{ backgroundColor:MD2Colors.grey500,flex: 1, height: 1,top:20}} />
              </View>
              <View style={{bottom:10}}>
                <FlatList ref={carouselRef} data={Data} keyExtractor={(item) => item.id} renderItem={renderCard} horizontal ={true} scrollEnabled={false}/>
              </View>
              <View style={{ flexDirection: 'row',margin:10,bottom:10}}>
                <Text style={{ margin: 10, fontSize: 16 }}>ALL PRIVILEGES</Text>
                <View style={{ backgroundColor:MD2Colors.grey500,flex: 1, height: 1,top:20}} />
              </View>
              <View style={{bottom:10}}>
                <FlatList data={Cards} keyExtractor={(item) => item.id} renderItem={renderitem} numColumns={2}/>
              </View>
             </View>
              <View style={{backgroundColor:MD2Colors.grey100,margin:10}}>
                <Text style={{ color: MD2Colors.grey500, fontSize: 85, fontWeight: 'bold',top:50}}>Live</Text>
                <Text style={{ color: MD2Colors.grey500, fontSize: 85, fontWeight: 'bold', marginBottom:30,top:20}}>it up!</Text>
                <Text style={{ color: MD2Colors.grey500, fontSize: 16, marginBottom: 80 }}>Carfted with Love in Bengaluru, India</Text>
              </View>
            </Animated.ScrollView>
          </Provider>
        </View>
    );
};