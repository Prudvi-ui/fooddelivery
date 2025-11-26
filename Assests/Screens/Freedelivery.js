import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function Freedelivery({ navigation }) {
    const [selectedTab, setSelectedTab] = useState('Sort');
    const [selectedSort, setSelectedSort] = useState('Relevance (Default)');
    const [isFilterModalVisible, setFilterModalVisible] = useState(false);
    const [modalsortVisible, setModalsortVisible] = useState(false);
    const [selectedsortOption, setSelectedsortOption] = useState('Relevance (Default)');
    const [isFav, setIsFav] = useState(null);
    const [favoriteId, setFavoriteId] = useState(null);
    const toggleFavorite = (id) => {
        setFavoriteId((prevId) => (prevId === id ? null : id)); // toggle off if same
    };
    const restaurants = [
        {
            id: '1',
            name: 'Ganesh Parlour',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHMDJ8xIyIq2U2QQ89wjYcYcn-q8upkQk0FQ&s',
            rating: 4.5,
            reviews: '12K+',
            time: '20-25 mins',
            cuisine: 'South Indian, Chinese',
            location: 'Dabagarden • 1.3 km',
            discount: '20% OFF',
            maxDiscount: '₹45',
        },
        {
            id: '2',
            name: 'Taco Bell',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBC-BpILnjga_EY_54pKIjKYQrwmI8FkBFK1UEBGAptd9T-pcnilHxE2NT0D41I-eYglU&usqp=CAU',
            rating: 4.3,
            reviews: '679',
            time: '25-30 mins',
            cuisine: 'Mexican, Fast Food, Snacks',
            location: 'Resapuvanipalem • 2.7 km',
            discount: '30% OFF',
            maxDiscount: '₹65',
        },
        {
            id: '3',
            name: 'Biryani Blues',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHloHv6fAzqgVwkhYXYaVNK4gUc84dWz6ipA&s',
            rating: 4.2,
            reviews: '8K+',
            time: '30-35 mins',
            cuisine: 'Hyderabadi, North Indian',
            location: 'MVP Colony • 1.5 km',
            discount: '40% OFF',
            maxDiscount: '₹100',
        },
        {
            id: '4',
            name: 'Pizza Palace',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX2qVJVcqAgIAkbBdrwT65E4koJdesQfh6aPKAU4FC2Xs1AqSevOwUNVDhlGavXbdrJAk&usqp=CAU',
            rating: 4.1,
            reviews: '2.3K',
            time: '20-22 mins',
            cuisine: 'Italian, Fast Food',
            location: 'Jagadamba • 2.2 km',
            discount: '25% OFF',
            maxDiscount: '₹80',
        },
        {
            id: '5',
            name: 'Wok Express',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPjKwMOofqCXVIUP9Y8H7bPG1f0M5tD7Daxg&s',
            rating: 4.4,
            reviews: '5K+',
            time: '28-35 mins',
            cuisine: 'Asian, Chinese',
            location: 'Seethammadhara • 3.1 km',
            discount: '35% OFF',
            maxDiscount: '₹70',
        },
        {
            id: '6',
            name: 'Burger Nation',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiutNeLTzOchDFK4X3UfA__qT6PNKJ5gfCuQ&s',
            rating: 4.0,
            reviews: '1.9K',
            time: '22-27 mins',
            cuisine: 'American, Burgers',
            location: 'Gajuwaka • 4.0 km',
            discount: '15% OFF',
            maxDiscount: '₹50',
        },
        {
            id: '7',
            name: 'Curry Leaf',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfmSEWrvNACDHXk47DnObIJ6WeN8L-KlImLwZWBePxcqIeg1X2Yy0-MtBV3XXTEmZJqWg&usqp=CAU',
            rating: 4.6,
            reviews: '3.2K',
            time: '30-40 mins',
            cuisine: 'Andhra, North Indian',
            location: 'Waltair Uplands • 2.8 km',
            discount: '50% OFF',
            maxDiscount: '₹120',
        },
        {
            id: '8',
            name: 'Sushi Corner',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaTcx_plz4qKAQm8txO9ZJ1ILn_tN-gb-ATw&s',
            rating: 4.7,
            reviews: '780',
            time: '25-30 mins',
            cuisine: 'Japanese, Sushi',
            location: 'Beach Road • 3.3 km',
            discount: '20% OFF',
            maxDiscount: '₹90',
        },
        {
            id: '9',
            name: 'Dosa Delight',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJLkdmNl2vyxV9YYnT9VoxnH_1XU_6IuSjdw&s',
            rating: 4.8,
            reviews: '10K+',
            time: '15-20 mins',
            cuisine: 'South Indian, Breakfast',
            location: 'Asilmetta • 1.1 km',
            discount: '10% OFF',
            maxDiscount: '₹30',
        },
        {
            id: '10',
            name: 'Grill House',
            image: 'https://thumbs.dreamstime.com/b/meat-mushrooms-falling-onto-barbecue-grill-flame-against-black-background-closeup-meat-mushrooms-falling-onto-191721098.jpg',
            rating: 4.2,
            reviews: '6.5K',
            time: '35-40 mins',
            cuisine: 'BBQ, Continental',
            location: 'Maddilapalem • 3.5 km',
            discount: '45% OFF',
            maxDiscount: '₹110',
        },
    ];

    const tabs = [
        'Sort',
        'Ratings',
        'Veg/Non-Veg',
        'Cost for two',
    ];

    const sortOptions = [
        'Relevance (Default)',
        'Delivery Time',
        'Rating',
        'Cost: Low to High',
        'Cost: High to Low',
    ];

    const ratingOptions = [
        'Ratings 4.5+',
        'Ratings 4.0+',
        'Ratings 3.5+',
    ];

    const costOptions = [
        'Rs.300-Rs.600',
        'Less than Rs.300',
    ];

    const vegNonVegOptions = [
        'Pure Veg',
        'Non Veg',
    ];
    const isAnyFilterSelected = () => {
        return (
            selectedSort !== sortOptions[0] ||
            selectedTab !== costOptions[0] ||
            selectedTab !== vegNonVegOptions[0]
        );
    };
     const RestaurantCard = ({ restaurant,navigation, isFav, onFavorite }) => {
            return(
            <TouchableOpacity onPress={()=> navigation.navigate('Restaurantsitems')}>
            <View
                style={{
                    flexDirection: 'row',
                    backgroundColor: '#fff',
                    borderRadius: 10,
                    marginBottom: 15,
                    overflow: 'hidden',
                    elevation: 3,
                    marginHorizontal: 10,
                    height: 160,
                    width: '90%', alignSelf: 'center'
                }}
            >
                {/* Left Side: Image */}
                <View style={{ width: '50%', position: 'relative' }}>
                    <Image
                        source={{ uri: restaurant.image }}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode="cover"
                    />
    
                    {/* Heart Icon */}
                    <TouchableOpacity
                        onPress={onFavorite}
                        style={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            backgroundColor: 'rgba(255,255,255,0.8)',
                            borderRadius: 20,
                            padding: 4,
                        }}
                    >
                        <Icons
                            name={isFav ? 'heart' : 'heart-outline'}
                            size={18}
                            color={isFav ? 'red' : 'black'}
                        />
                    </TouchableOpacity>
    
                    <View
                        style={{
                            position: 'absolute',
                            bottom: 8,
                            left: 8,
                        }}
                    >
                        <Text style={{ color: '#fff', fontSize: 15, fontWeight: 'bold' }}>
                            POCKET HERO {restaurant.discount} UPTO {restaurant.maxDiscount}
                        </Text>
                    </View>
                </View>
    
                <View style={{ width: '50%', padding: 10, justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text
                            style={{ fontWeight: 'bold', fontSize: 16, flexShrink: 1 }}
                            numberOfLines={1}
                        >
                            {restaurant.name}
                        </Text>
                        <Icons name="dots-vertical" size={18} color="#555" />
                    </View>
    
                    <Text style={{ fontSize: 13, color: 'black', lineHeight: 16, fontWeight: 'bold' }}>
                        {restaurant.rating} ({restaurant.reviews}) • {restaurant.time}
                    </Text>
                    <Text style={{ fontSize: 13, color: '#555', lineHeight: 16 }}>
                        {restaurant.cuisine}
                    </Text>
                    <Text style={{ fontSize: 13, color: '#555', lineHeight: 16 }}>
                        {restaurant.location}
                    </Text>
                </View>
            </View>
            </TouchableOpacity>
        );
      };
    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{ position: 'relative', backgroundColor: 'black' }}>
                <Image
                    source={require('../Images/free.jpg')}
                    style={{ height: 250, width: '100%', top: 50 }}
                />
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ position: 'absolute', top: 10, left: 10, zIndex: 1 }}
                >
                    <IconButton
                        icon="arrow-left"
                        size={25}
                        iconColor={MD2Colors.white}
                        style={{ backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 30, marginTop: 50, right: 16 }}
                    />
                </TouchableOpacity>
            </View>
            <SafeAreaView style={{ flex: 1 }}>
                <View style={{ top: 50, position: 'absolute', left: 0, right: 0, paddingHorizontal: 10 }}>
                    <ScrollView horizontal={true} showsHorizontalScrollIndicator={true} contentContainerStyle={{ paddingVertical: 10 }}>
                        <View style={{ flexDirection: 'row' }}>
                            {[
                                { label: 'Filter', icon: 'filter-variant', onPress: () => setFilterModalVisible(true) },
                                { label: 'Sort by', icon: 'chevron-down', onPress: () => setModalsortVisible(true) },
                                { label: 'Ratings 4.0+' },
                                { label: 'Pure Veg' },
                                { label: 'Rs.300-Rs.600' },
                                { label: 'Less than Rs.300' },
                            ].map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={item.onPress}
                                    style={{
                                        backgroundColor: 'white',
                                        borderWidth: 1,
                                        borderColor: 'grey',
                                        borderRadius: 20,
                                        paddingHorizontal: 10,
                                        height: 35,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        flexDirection: 'row',
                                        marginRight: 10,
                                    }}
                                >
                                    <Text style={{ fontSize: 14 }}>{item.label}</Text>
                                    {item.icon && (
                                        <Icons name={item.icon} size={20} color="black" style={{ marginLeft: 5 }} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
                </View>
                <Modal
                    visible={isFilterModalVisible}
                    animationType="slide"
                    transparent={true}
                    onRequestClose={() => setFilterModalVisible(false)}
                >
                    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}>
                        <View style={{ height: '80%', backgroundColor: '#fff', borderTopRightRadius: 20, borderTopLeftRadius: 20, overflow: 'hidden' }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: 20 }}>
                                <Text style={{ fontSize: 20, top: 10 }}>Filter</Text>
                                <TouchableOpacity onPress={() => setFilterModalVisible(false)} style={{ position: 'absolute', top: 10, right: 10, zIndex: 10 }}>
                                    <Icons name="close" size={24} color="black" />
                                </TouchableOpacity>
                            </View>
                            <Divider style={{ height: 1 }} />
                            {/* Vertical Tabs Filter Code */}
                            <View style={{ flexDirection: 'row', flex: 1 }}>
                                <View style={{ width: 120, backgroundColor: '#f6f6f6' }}>
                                    {tabs.map((tab, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            onPress={() => setSelectedTab(tab)}
                                            style={{
                                                padding: 15,
                                                backgroundColor: selectedTab === tab ? '#fff' : '#f6f6f6',
                                                borderLeftWidth: 4,
                                                borderLeftColor: selectedTab === tab ? 'orange' : 'transparent',
                                            }}
                                        >
                                            <Text style={{ color: selectedTab === tab ? 'orange' : '#333' }}>{tab}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                                <View style={{ flex: 1, padding: 20 }}>
                                    {selectedTab === 'Sort' && (
                                        <View>
                                            <Text style={{ fontSize: 18, marginBottom: 10 }}>SORT BY</Text>
                                            {sortOptions.map((option, index) => (
                                                <TouchableOpacity key={index} onPress={() => setSelectedSort(option)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                                                    <RadioButton
                                                        value={option}
                                                        status={selectedSort === option ? 'checked' : 'unchecked'}
                                                        onPress={() => setSelectedSort(option)}
                                                        color='orange'
                                                    />
                                                    <Text style={{ marginLeft: 8 }}>{option}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}

                                    {selectedTab === 'Ratings' && (
                                        <View>
                                            <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                                            {ratingOptions.map((option, index) => (
                                                <TouchableOpacity
                                                    key={index}
                                                    onPress={() => setSelectedSort(option)}
                                                    style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                                                >
                                                    <Checkbox
                                                        status={selectedSort === option ? 'checked' : 'unchecked'}
                                                        onPress={() => setSelectedSort(option)}
                                                        color="orange"
                                                    />
                                                    <Text style={{ marginLeft: 8 }}>{option}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}

                                    {selectedTab === 'Cost for two' && (
                                        <View>
                                            <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                                            {costOptions.map((option, index) => (
                                                <TouchableOpacity
                                                    key={index}
                                                    onPress={() => setSelectedSort(option)}
                                                    style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                                                >
                                                    <Checkbox
                                                        status={selectedSort === option ? 'checked' : 'unchecked'}
                                                        onPress={() => setSelectedSort(option)}
                                                        color="orange"
                                                    />
                                                    <Text style={{ marginLeft: 8 }}>{option}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}

                                    {selectedTab === 'Veg/Non-Veg' && (
                                        <View>
                                            <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                                            {vegNonVegOptions.map((option, index) => (
                                                <TouchableOpacity
                                                    key={index}
                                                    onPress={() => setSelectedSort(option)}
                                                    style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                                                >
                                                    <Checkbox
                                                        status={selectedSort === option ? 'checked' : 'unchecked'}
                                                        onPress={() => setSelectedSort(option)}
                                                        color="orange"
                                                    />
                                                    <Text style={{ marginLeft: 8 }}>{option}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </View>
                            </View>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    padding: 15,
                                    borderTopWidth: 1,
                                    borderColor: '#eee',
                                    backgroundColor: '#fff',
                                }}
                            >
                                {/* Clear Filters Button */}
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedTab(tabs[0]);
                                        setSelectedSort(sortOptions[0]);
                                        setSelectedSort(costOptions[0]);
                                        setSelectedSort(vegNonVegOptions[0]);
                                    }}
                                    style={{
                                        flex: 1,
                                        marginRight: 10,
                                        paddingVertical: 12,
                                        alignItems: 'center',
                                        borderRadius: 10,
                                        borderWidth: 1,
                                        borderColor: 'orange',
                                    }}
                                >
                                    <Text style={{ color: 'orange', fontWeight: 'bold' }}>Clear Filters</Text>
                                </TouchableOpacity>

                                {/* Apply Button */}
                                <TouchableOpacity
                                    disabled={!isAnyFilterSelected()}
                                    onPress={() => {
                                        // Apply filters logic
                                        setFilterModalVisible(false);
                                    }}
                                    style={{
                                        flex: 1,
                                        marginLeft: 10,
                                        paddingVertical: 12,
                                        alignItems: 'center',
                                        borderRadius: 10,
                                        backgroundColor: isAnyFilterSelected() ? 'orange' : '#ccc',
                                    }}
                                >
                                    <Text
                                        style={{
                                            color: isAnyFilterSelected() ? 'white' : 'grey',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        Apply
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalsortVisible}
                onRequestClose={() => setModalsortVisible(false)}
            >
                <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)', padding: 20 }}>
                    <View style={{ backgroundColor: 'white', borderRadius: 10, padding: 20 }}>
                        {sortOptions.map((option) => (
                            <View key={option} style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <RadioButton
                                    value={option}
                                    status={selectedsortOption === option ? 'checked' : 'unchecked'}
                                    onPress={() => setSelectedsortOption(option)}
                                    color='orange'
                                />
                                <Text onPress={() => setSelectedsortOption(option)}>{option}</Text>
                            </View>
                        ))}

                        <TouchableOpacity onPress={() => setModalsortVisible(false)} style={{ marginTop: 20, backgroundColor: 'black', paddingVertical: 10, borderRadius: 5, alignItems: 'center' }}>
                            <Text style={{ color: 'white' }}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
            <Text style={{ fontSize: 17, fontWeight: 'bold', margin: 10, marginTop: 110 }}>Restaurants to explore</Text>
            <ScrollView>
                <FlatList
                    data={restaurants}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) =>
                        <RestaurantCard
                            restaurant={item}
                            isFav={item.id === favoriteId}
                            onFavorite={() => toggleFavorite(item.id)}
                        />}
                />
            <View style={{ backgroundColor: MD2Colors.grey100, marginTop: 25 }}>
                <View style={{ marginTop: 95, marginLeft: 25, textAlign: 'left' }}>
                    <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold' }}>Live</Text>
                    <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold', marginBottom: 30 }}>it up!</Text>
                </View>
                <Text style={{ color: MD2Colors.grey500, fontSize: 16, marginLeft: 25, marginBottom: 80 }}>Carfted with Love in Begaluru, India</Text>
            </View>
            </ScrollView>
        </View>
    );
};