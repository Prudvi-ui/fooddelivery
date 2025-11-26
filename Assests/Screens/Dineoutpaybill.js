import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, ImageBackground, TextInput } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
const menuImages = [
    { uri: 'https://marketplace.canva.com/EAGGSKsak_g/1/0/1035w/canva-gray-illustrative-restaurant-menu-vim-g2EDl7U.jpg' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQsq50XkvW9VgIiBubUAta8GBea-rorDCaILyeJCScIjIOKcnHNj2VAwUrQep2b679j9Q&usqp=CAU' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt2eRX4YfgxIcrT7uuk3D2dJpTGA2hCqNnxZ922GwrMtbDoDCCms_9qIGuj2MjWZC1xV0&usqp=CAU' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy2BdJAYJ0qhVRcIfH7VwIKyf1pj1D3-qB2JBXFn4ICGFSAgzLUh437xwHgH87rbGWRjc&usqp=CAU' }
];

const photoImages = [
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHlf0lfNxWV4g_QksOGZNHeRuyCP3aCgjXCQ&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCtgrl6uodw9MtfM43Fh2OAFs5ugyliLnuoQ&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb3JuIv4qV_6YF7ywjUCChlKNEG2fnHuw3rA&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGS1CInw3lWTqtbcvJdaLtFvHcfCKD7LoxGw&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjmgaoOwgRHkfccX4M1czpDlQFakyyRSHFnA&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtIoiUFE5TdMp6ztwaPddC2vDYKYC3PN5Vdg&s' }
];
 const images = [
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJtMbgYJc_bYP-kDTYRu-I_YvRT191vHMYNw&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHrZt4puHl4ifz2tUHRRii7ruYRQU-9Gml8w&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWap5gpgHp0JGrinUaE9WJV5kqG4qyLGR2Mw&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY7O_3sPT_bLYEL06uDdYg301wCVhAas9F2g&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuYWi-9AQTm7-hzZMQ2WD69sXapQeA5dEM3Q&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWwXiCGMOJWVLaINybpK_RMbZT35VPCQ6S7Q&s' },
    { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdWPzgJkstd0rds9qWiBde--Dw_4sB-FdGSg&s' },
  ];
export default function Dineoutpaybill({ navigation }) {
    const [favorites, setFavorites] = useState([]);
    const [offerType, setOfferType] = useState('prebooking');
    const [isExpanded1, setIsExpanded1] = useState(true);
    const [isExpanded2, setIsExpanded2] = useState(true);
    const [isExpanded3, setIsExpanded3] = useState(true);


  const toggleSection1 = () => {
    setIsExpanded1((prev) => !prev);
  };
  const toggleSection2 = () => {
    setIsExpanded2((prev) => !prev);
  };
  const toggleSection3 = () => {
    setIsExpanded3((prev) => !prev);
  };
    const toggleFavorite = (index) => {
        setFavorites((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };
    return (
        <ScrollView style={{ backgroundColor: '#F9F7F7' }}>
            {/* Swiper for Image Slider */}
            <View style={{ height: 250 }}>
                <Swiper
                    autoplay={true}
                    style={{ borderBottomLeftRadius: 16, borderBottomRightRadius: 16 }}
                >
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmnoKR_m6sJK3FNprc9IbtXFrOSI9f87Eg_w&s' }}
                        style={{ width: width, height: 280 }}
                    />
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGghgJ7esaJXoexEm6ZByIDnmz_K5Uz3bTgQ&s' }}
                        style={{ width: width, height: 280 }}
                    />
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd-L4QNhHXwGv-QLaRvk2CWvmu942Hj_Hnnw&s' }}
                        style={{ width: width, height: 280 }}
                    />
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNcsQFo2da7pF-nDsIaRfoneahpcL4CATwlA&s' }}
                        style={{ width: width, height: 280 }}
                    />
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV7vi8NlDFp0KxAtPJ4zhbG2sDxaQ4ZQKRGg&s' }}
                        style={{ width: width, height: 280 }}
                    />
                </Swiper>
                <IconButton icon={'arrow-left'} iconColor='black' size={20} onPress={() => navigation.goBack()} style={{ position: 'absolute', marginTop: 40, backgroundColor: 'white' }} />
                <View style={{ position: 'absolute', marginTop: 40, right: 10, flexDirection: 'row' }}>
                    {/* Favorite Icon */}
                    <TouchableOpacity
                        onPress={() => toggleFavorite(0)}
                        style={{
                            marginRight: 12,
                            backgroundColor: 'white',
                            borderRadius: 20,
                            padding: 4,
                        }}
                    >
                        <Icons
                            name={favorites.includes(0) ? 'heart' : 'heart-outline'}
                            size={20}
                            color={favorites.includes(0) ? 'red' : 'black'}
                        />
                    </TouchableOpacity>

                    {/* Share Icon */}
                    <TouchableOpacity
                        onPress={async () => {
                            try {
                                await Share.share({
                                    message: `Check out this restaurant: ${restaurants[index].name}`,
                                });
                            } catch (error) {
                                console.log('Error sharing:', error.message);
                            }
                        }}
                        style={{
                            backgroundColor: 'white',
                            borderRadius: 20,
                            padding: 4,
                        }}
                    >
                        <Icons name="share-variant" size={20} color="black" />
                    </TouchableOpacity>
                </View>

            </View>

            {/* Restaurant Card */}
            <View
                style={{
                    backgroundColor: '#fff',
                    marginHorizontal: 12,
                    marginTop: -20,
                    borderRadius: 16,
                    padding: 16,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 3 },
                    shadowOpacity: 0.1,
                    shadowRadius: 5,
                    elevation: 4,
                }}
            >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1a1a1a' }}>
                        Midway - Elegant Hotel
                    </Text>
                    <View
                        style={{
                            backgroundColor: '#1abc9c',
                            borderRadius: 5,
                            paddingHorizontal: 8,
                            paddingVertical: 4,
                            flexDirection: 'row',
                            alignItems: 'center',
                        }}
                    >
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>4.3 ★</Text>
                    </View>
                </View>
                <Text style={{ color: '#555', marginTop: 4 }}>
                    0.8 km · Elegant Hotel, Ram Nagar, Vizag
                </Text>
                <Text style={{ color: '#888', marginTop: 2 }}>
                    South Indian, Andhra | ₹1000 for two
                </Text>

                <View style={{ flexDirection: 'row', marginTop: 12, alignItems: 'center' }}>
                    <Text style={{ color: 'green', fontWeight: '600' }}>Open</Text>
                    <Text style={{ marginLeft: 4, color: '#555' }}>till 10:30PM</Text>
                </View>
            </View>

            {/* Offers Section */}
            <View style={{ margin: 16, backgroundColor: '#fff', borderRadius: 16, padding: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 12 }}>Offers for you</Text>

                <ToggleButton.Row
                    onValueChange={value => setOfferType(value)}
                    value={offerType}
                    style={{ backgroundColor: '#f0f0f0', borderRadius: 12 }}
                >
                    <ToggleButton
                        value="prebooking"
                        style={{
                            flex: 1,
                            borderRadius: 12,
                            backgroundColor: offerType === 'prebooking' ? '#FF6E00' : 'transparent',
                            paddingVertical: 10,
                            paddingHorizontal: 12,
                        }}
                        icon={() => (
                            <Text
                                style={{
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                    color: offerType === 'prebooking' ? '#fff' : '#000',
                                }}
                            >
                                Pre-booking offers
                            </Text>
                        )}
                    />
                    <ToggleButton
                        value="walkin"
                        style={{
                            flex: 1,
                            borderRadius: 12,
                            backgroundColor: offerType === 'walkin' ? '#FF6E00' : 'transparent',
                            paddingVertical: 10,
                            paddingHorizontal: 12,
                        }}
                        icon={() => (
                            <Text
                                style={{
                                    textAlign: 'center',
                                    fontWeight: 'bold',
                                    color: offerType === 'walkin' ? '#fff' : '#888',
                                }}
                            >
                                Walk-in offers
                            </Text>
                        )}
                    />
                </ToggleButton.Row>

                {/* Offers content */}
                <View style={{ marginTop: 16 }}>
                    {offerType === 'prebooking' ? (
                        <Text style={{ fontWeight: 'bold', fontSize: 15 }}>
                            Flat 20% Off on Total Bill{' '}
                            <Text style={{ fontWeight: 'normal', color: 'orange' }}>
                                with 1 Month at just ₹149 ₹1
                            </Text>
                        </Text>
                    ) : (
                        <Text style={{ fontWeight: 'bold', fontSize: 15 }}>
                            Flat 15% Off on Total Bill{' '}
                            <Text style={{ fontWeight: 'normal', color: 'orange' }}>
                                Pay bill via swiggy to get offer
                            </Text>
                        </Text>
                    )}
                </View>
                <View style={{ backgroundColor: '#e8faf3', borderRadius: 10, padding: 10 }}>
                    <Text style={{ fontWeight: 'bold' }}>10% off upto ₹500</Text>
                    <Text style={{ color: '#777' }}>use HDFCCEMI | Above ₹3500</Text>
                </View>
            </View>
            <View style={{ flex: 1,padding: 16 }}>

                {/* Menu Section */}
                <View>
                    <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Menu</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {menuImages.map((item, index) => (
                            <Image
                                key={index}
                                source={item}
                                style={{
                                    width: 200,
                                    height: 300,
                                    borderRadius: 12,
                                    marginRight: 12,
                                    backgroundColor: '#f0f0f0'
                                }}
                            />
                        ))}
                    </ScrollView>
                </View>
                {/* Photos Section */}
                   <View style={{ marginTop: 24 }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Photos</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {photoImages.map((item, index) => (
            <Image
              key={index}
              source={item}
              style={{
                width: '48%',
                height: 120,
                borderRadius: 12,
                marginBottom: 12,
                backgroundColor: '#f0f0f0'
              }}
            />
          ))}
        </View>
        </View>
        </View>
         <View style={{ backgroundColor: '#fff', padding: 16, flex: 1 }}>

      {/* Amenities */}
      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 8 }}>Amenities (4)</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 }}>
        <Text style={{ width: '48%', fontSize: 16, marginBottom: 8 }}>☆ Parking available</Text>
        <Text style={{ width: '48%', fontSize: 16, marginBottom: 8 }}>☆ Smoking area</Text>
        <Text style={{ width: '48%', fontSize: 16, marginBottom: 8 }}>☆ Valet parking</Text>
        <Text style={{ width: '48%', fontSize: 16, marginBottom: 8 }}>☆ SwiggyPay accepted</Text>
      </View>

      {/* Location */}
      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 8 }}>Location</Text>
      <Image
        source={{uri:'https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/201411251113519911_map_image.jpg'}}
        style={{ width: '100%', height: 200, borderRadius: 12, marginBottom: 8 }}
        resizeMode="cover"
      />
      <Text style={{ fontSize: 15, color: '#333', marginBottom: 16 }}>
        0.8 km · Plot 10-52-1, 1St Floor, Opposite Seven Hills Hospital, Bhanoji Nagar, Ram Nagar, Vizag, Andhra Pradesh
      </Text>

      {/* Help Section */}
      <TouchableOpacity style={{ backgroundColor: '#FFF3CD', borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <Text style={{ fontSize: 16, color: '#856404' }}>
          Have queries or need help with something?
        </Text>
        <Text style={{ color: '#D39E00', fontWeight: '600', marginTop: 4 }}>
          View help & support
        </Text>
      </TouchableOpacity>
      </View>
       <View style={{ marginTop: 10, paddingHorizontal: 16 }}>
      <TouchableOpacity
        onPress={toggleSection1}
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Text style={{ fontSize: 18, fontWeight: '600' }}>
          Recommended options in Casual Dining
        </Text>
        <Icons
          name={isExpanded1 ? 'chevron-up' : 'chevron-down'}
          size={28}
          color="#333"
        />
      </TouchableOpacity>

      {isExpanded1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {images.map((img, i) => (
            <View
              key={i}
              style={{
                width: 130,
                height: 140,
                marginRight: 12,
                borderRadius: 12,
                overflow: 'hidden',
                backgroundColor: '#f2f2f2',
              }}
            >
              <Image
                source={img}
                style={{ width: '100%', height: 100 }}
                resizeMode="cover"
              />
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: 14,
                  marginTop: 6,
                }}
              >
                FLAT {i === 1 ? '20' : '15'}% OFF
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
    <Divider style={{height:1,marginTop:10,margin:10,top:10}}/>
    <View style={{ marginTop:15, paddingHorizontal: 16 }}>
      <TouchableOpacity
        onPress={toggleSection2}
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Text style={{ fontSize: 18, fontWeight: '600' }}>
          Near Hotels
        </Text>
        <Icons
          name={isExpanded2 ? 'chevron-up' : 'chevron-down'}
          size={28}
          color="#333"
        />
      </TouchableOpacity>

      {isExpanded2 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {images.map((img, i) => (
            <View
              key={i}
              style={{
                width: 130,
                height: 140,
                marginRight: 12,
                borderRadius: 12,
                overflow: 'hidden',
                backgroundColor: '#f2f2f2',
              }}
            >
              <Image
                source={img}
                style={{ width: '100%', height: 100 }}
                resizeMode="cover"
              />
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: 14,
                  marginTop: 6,
                }}
              >
                FLAT {i === 1 ? '20' : '15'}% OFF
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
    <Divider style={{height:1,marginTop:10,margin:10,top:10}}/>
    <View style={{ marginTop: 10, paddingHorizontal: 16 }}>
      <TouchableOpacity
        onPress={toggleSection3}
        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Text style={{ fontSize: 18, fontWeight: '600' }}>
          More South Indian restaurants
        </Text>
        <Icons
          name={isExpanded3 ? 'chevron-up' : 'chevron-down'}
          size={28}
          color="#333"
        />
      </TouchableOpacity>

      {isExpanded3 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {images.map((img, i) => (
            <View
              key={i}
              style={{
                width: 130,
                height: 140,
                marginRight: 12,
                borderRadius: 12,
                overflow: 'hidden',
                backgroundColor: '#f2f2f2',
              }}
            >
              <Image
                source={img}
                style={{ width: '100%', height: 100 }}
                resizeMode="cover"
              />
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: 14,
                  marginTop: 6,
                }}
              >
                FLAT {i === 1 ? '20' : '15'}% OFF
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
            {/* Bottom Buttons */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 30 }}>
                <TouchableOpacity onPress={()=> navigation.navigate('Booktable')}
                    style={{
                        flex: 1,
                        marginRight: 10,
                        backgroundColor: '#FFEDE4',
                        padding: 14,
                        borderRadius: 10,
                        alignItems: 'center',
                    }}
                >
                    <Text style={{ color: '#FF6E00', fontWeight: 'bold' }}>Book a table</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=> navigation.navigate('Paybillnow')}
                    style={{
                        flex: 1,
                        backgroundColor: '#FF6E00',
                        padding: 14,
                        borderRadius: 10,
                        alignItems: 'center',
                    }}
                >
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Pay bill now</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};