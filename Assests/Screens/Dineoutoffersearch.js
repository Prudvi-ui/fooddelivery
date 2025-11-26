import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, ImageBackground, TextInput } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
export default function Dineoutoffersearch({ navigation }) {
    const [favorites, setFavorites] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleFavorite = (index) => {
        setFavorites((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };
    const restaurants = [
        {
            name: 'Jai Jaganath Rest...',
            distance: '0.2 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU4y0bIs7-m2vQjiiWg9wt-Df3mNcjDmGxXQ&s' },
        },
        {
            name: 'Chola Restaurant',
            distance: '0.5 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiCcy2Re7DAZH_e_S-N2H8oT5dUWbLdgDFbw&s' },
        },
        {
            name: 'Rockdale',
            distance: '0.5 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp2vIsYCnreBCE-4xNurLTjdA_q3iOymBkaQ&s' },
        },
        {
            name: 'Innocent Bachelor',
            distance: '0.6 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2THYR1OKL4-pp-Ci6AzlMmxAHb-43XYWsdA&s' },
        },
        {
            name: 'Shah Zafran',
            distance: '0.6 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHSA8OuQx7UDL-Sy5l-7Gb1LtAB-Pt1g9_7w&s' },
        },
        {
            name: 'Midway- Elegant...',
            distance: '0.8 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3zF8YArHeKErZTx182eWSiHCEl0_JkhDupw&s' },
        },
        {
            name: 'Tulips Hotel Green..',
            distance: '0.8 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4djBQtAY7Y_prMfFM-x67i6mXXSNm5UObJw&s' },
        },
        {
            name: '4 Seasons Bakery...',
            distance: '0.8 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXAOKU9bd9Kj48fBfAS4Yial8sC2qrjL2jbQ&s' },
        },
        {
            name: 'Hotel V Pride',
            distance: '0.9 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuOuyrb6Z8nmcpqEr3tddRbzGqVv4Lbh2RRw&s' },
        },
        {
            name: 'Cosmic House',
            distance: '0.9 km',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXyWpXM6XdVWzzXZ-I1i5lf2p5DpKrQ8G7nQ&s' },
        },
    ];

    const filteredRestaurants = restaurants.filter((r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const popularSearches = [
        { label: 'BOOK TABLE', image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPHNOKWSiJAhajmG4SpKzm7I3sJ_lLhqpVEw&s' }, screen: 'Dineoutrestaurant' },
        { label: 'POPULAR AREAS', image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsP--EK9Es0-fiygebFIjb1d5I6qnk4JhwXQ&s' }, screen: 'Dineoutlocations' },
        { label: 'TOP CUISINES', image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ6ifOpyd-HKXDQwPZ8bHNfz6FlZWE_d43VQ&s' }, screen: 'Dineoutcuisines' },
    ];
    return (
        <ScrollView style={{ padding: 15, backgroundColor: '#fff' }}>
            <View style={{ flexDirection: 'row', marginTop: 25 }}>
                <IconButton icon={'arrow-left'} iconColor='black' size={24} onPress={() => navigation.goBack()} />
                <Text style={{ fontSize: 16, marginTop: 15 }}>Search for restaurants, localities, cuisines</Text>
            </View>
            <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search 'Chinese' or 'Cafe'"
                placeholderTextColor="#aaa"
                style={{
                    height: 45,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: '#eee',
                    paddingHorizontal: 15,
                    backgroundColor: '#fff',
                    fontSize: 16,
                    marginBottom: 20,

                }}
            />
            <View style={{ flexDirection: 'row' }} >
                <Icons name="navigation-variant" size={24} color={MD2Colors.deepOrange500} />
                <Text style={{ fontWeight: '600', fontSize: 16, marginBottom: 10 }}>ARE YOU HERE?</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {filteredRestaurants.map((item, index) => (
                    <View key={index} style={{ marginRight: 15 }}>
                        <Card
                            style={{
                                width: 150,
                                borderRadius: 15,
                                overflow: 'hidden',
                            }}
                        >
                            <View style={{ position: 'relative' }}>
                                <Card.Cover source={item.image} style={{ height: 100 }} />
                                {/* Heart Icon */}
                                <TouchableOpacity
                                    onPress={() => toggleFavorite(index)}
                                    style={{
                                        position: 'absolute',
                                        top: 8,
                                        right: 8,
                                        backgroundColor: 'white',
                                        borderRadius: 20,
                                        padding: 4,
                                    }}
                                >
                                    <Icons
                                        name={favorites.includes(index) ? 'heart' : 'heart-outline'}
                                        size={20}
                                        color={favorites.includes(index) ? 'red' : 'gray'}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View style={{ padding: 10 }}>
                                <Text style={{ fontWeight: 'bold', fontSize: 14 }}>{item.name}</Text>
                                <Text style={{ color: '#777', fontSize: 12, marginBottom: 10 }}>
                                    {item.distance}
                                </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Dineoutpaybill')}
                                    style={{
                                        backgroundColor: '#FFE5DD',
                                        paddingVertical: 6,
                                        borderRadius: 8,
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text style={{ color: '#FF5C00', fontWeight: '600' }}>Pay Bill</Text>
                                </TouchableOpacity>
                            </View>
                        </Card>
                    </View>
                ))}
            </ScrollView>
            <Text style={{ fontWeight: '500', fontSize: 16, marginVertical: 15 }}>POPULAR SEARCHES</Text>
            <View style={{ flexDirection: 'row', gap: 15 }}>
                {popularSearches.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => navigation.navigate(item.screen)}
                        style={{
                            alignItems: 'center',
                            width: 80,
                            padding: 10,
                            borderRadius: 12,
                            backgroundColor: '#f9f9f9',
                            height: 90, borderWidth: 1, borderColor: MD2Colors.grey300
                        }}
                    >
                        <Text style={{ fontSize: 12, textAlign: 'center', fontWeight: '600' }}>{item.label}</Text>
                        <Image source={item.image} style={{ width: 40, height: 40, top: 7 }} />
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
};
