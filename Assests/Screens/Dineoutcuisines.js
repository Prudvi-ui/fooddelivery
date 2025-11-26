import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, ImageBackground } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
const restaurantNames = [
    'Spice Garden', 'The Burger Hub', 'Pasta Point', 'Grill Nation', 'Urban Tadka',
    'Sushi House', 'Curry Kingdom', 'Tandoori Treats', 'Biryani Express', 'Pizza Planet',
    'Wrap & Roll', 'The Noodle Box', 'BBQ Barn', 'Fusion Feast', 'Taco Territory',
    'Dosa Delight', 'Chili & Chaat', 'Kebab Central', 'The Pancake Spot', 'Zesty Zing',
    'Foodie’s Heaven', 'Naan & Curry', 'Flame & Skewers', 'Wok Express', 'The Deli Stop',
    'Hearty Bites', 'Tiffin Tales', 'Cheesy Crust', 'Garam Masala', 'Bento Box',
    'Mom’s Kitchen', 'Crispy Corner', 'Magic Masala', 'The Vegan Joint', 'Taste of Punjab',
    'Noodle Nirvana', 'Royal Rasoi', 'Mediterraneo', 'Scoop & Swirl', 'The Grill Lab',
    'Momo Station', 'Gusto Italiano', 'The Chaap House', 'Quick Curry', 'Sub Delight',
    'Desi Tandoor', 'Chaat Street', 'The Spice Route', 'Rice & Bowl', 'The Local Zaika'
];
const restaurantAddresses = [
    '12 MG Road, Bangalore', '221B Baker Street, London', '5th Avenue, NYC',
    'Sector 18, Noida', 'Marathahalli, Bangalore', 'Churchgate, Mumbai',
    'Connaught Place, Delhi', 'Jubilee Hills, Hyderabad', 'Anna Nagar, Chennai',
    'Park Street, Kolkata', 'Powai, Mumbai', 'BTM Layout, Bangalore',
    'Koramangala, Bangalore', 'Baner, Pune', 'Lajpat Nagar, Delhi',
    'Kalyani Nagar, Pune', 'Salt Lake, Kolkata', 'Whitefield, Bangalore',
    'Hitech City, Hyderabad', 'South Ex, Delhi', 'Bandra West, Mumbai',
    'Cyber City, Gurgaon', 'Viman Nagar, Pune', 'Indiranagar, Bangalore',
    'Saket, Delhi', 'Alwarpet, Chennai', 'Gachibowli, Hyderabad',
    'Shivaji Nagar, Pune', 'New Market, Kolkata', 'Karol Bagh, Delhi',
    'Jayanagar, Bangalore', 'Dadar, Mumbai', 'T Nagar, Chennai',
    'Civil Lines, Delhi', 'Kolkata Airport Area', 'Borivali, Mumbai',
    'Porur, Chennai', 'Manikonda, Hyderabad', 'Camp, Pune',
    'Behala, Kolkata', 'Noida Extension', 'Velachery, Chennai',
    'Parel, Mumbai', 'Malleswaram, Bangalore', 'Hauz Khas, Delhi',
    'Kharadi, Pune', 'Ameerpet, Hyderabad', 'Dum Dum, Kolkata',
    'Rohini, Delhi', 'Kundalahalli, Bangalore'
];
const imagePool = [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVABgeduCvenJ-o14G4bPaLOh6xQRIZV3X-g&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp2xh06OSFiZX89BB8nAsnTXi9-tU61pCjXVKZrjWOBa9FlrIntZ_PvoHkYph_5cMVqjw&usqp=CAU',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxZz_3x-h3eCS-P2gQM8YsKfoM-haINGmtA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzNFvNeny6IE3DhQP4TQss3tUOHAaJF3O49A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7P8Z9ChI6OpIuE8wCa-tKavv0rLLMrVejw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQndFDi_K-yNLK8alNhmg3Gh7aBLXeaitVFJw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOPVHgr5Ho_0wc2O6ElOl5AZQtp5vQzBib1A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFsgEqmphobqnTLIMr5WxVJ67gBaa2Izqj8A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQk865veD6pkGJu5BOrN6ApG3wV8YpHnXFLQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShl7k3hmUkDZuTP3C_Y3eCD4NCPz1uSEBw2Q&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuacJGiTw_0MJIDtIl6G5IMOobh1Jngg--mQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlcKOX7akvE_4rKpwdoT-UOBEvFDTlmQgXRw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhSdEIvJJuPnZkZPYIAl3l8qx-YdmJttYWVg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgMrp9vSGrbGJv3izKFD1vnJ4o6n_JY-QQeQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH8nnGE8VcY6uCgAsmqBUT1p1etXCUT4jRA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMoxemsmu1-lioBManAP0IIEVY8cFFBCA3fg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT01yOqS68nPF9nTrigMO7vonSm2TkDSoOJBQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRCBmZbFZSjapCpFBZUPhtlf9wUwB_BR12pA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPDHHI6GxfgjJyVHJ0bFPmMtT2Mtl9sOWHFw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyvQcuTNVMpJA9f2wuak81HRkEl7ALD6lEGg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHVZLpRW11h_kvpDxqTeOqi03eDJnuBS3kPQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnVod72HLZH2YDpP80BmYvmSAGGqDo2V9lQ&s',
];
const Data = [
    { id: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR-MRygFRD3VidMHxnj_80MP3U3VR_Q4AJKw&s', tex: 'Specials' },
    { id: 2, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnYro54QOqJWN-600MxV_CkuR2zlsFLvq-LSSvHxfN5FYvdeoL2RjNpLT4OERjsM_mzOw&usqp=CAU', tex: 'Biryani' },
    { id: 3, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-rrszacwG4Vl190ONLbx4MXVQ32p_mghhor3Xc5GbB5bRxBQVj7x0n5eXCkQ1vbZp4sc&usqp=CAU', tex: 'Cakes' },
    { id: 4, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZVnPr3rp3n6VwPjYNfgtmIVUT4LKPTbIZpopTA1jJa0bqCE5Ptb1ekfBfrkPdQ3tRrZg&usqp=CAU', tex: 'South Indian' },
    { id: 5, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfnsRqUoCR9l9KyggurHkLSneR6eH4t1n8QQ&s', tex: 'Shake' },
    { id: 6, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdApL518KfCl3R-DdEoHV6CspSarH-GbWU6rwgFLu5gmo3oDwo9WBBu-WEvo8Vo3i7HdU&usqp=CAU', tex: 'North Indian' },
    { id: 7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSflqgl4QMO5Y5sx2iO8erRxPbeoaJMj5IW2pPc-9tV7i7ejUOnd_Rf-95OkelqDoHvxjc&usqp=CAU', tex: 'Ice Cream' },
    { id: 8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU61Eq2XO7JfJnxl_aCSaquY7TtDYc8Pk39hff_7fRfEdxFKSpnVjHqRDD45tQBN6J6U4&usqp=CAU', tex: 'Burgers' },
    { id: 9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6JoIt-SI4Zm6DsXuhqwhB0GjfqpXXh5dITQ&s', tex: 'Pizzas' },
    { id: 10, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn2Pq97D7oJsCtzSZikqyNjYnbctkXgA8muQ&s', tex: 'Rasmalai' },
    { id: 11, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBpy1I_JS5clDMyWtNlTd5ewOt0YxcdfLNfw&s', tex: 'Salad' },
    { id: 12, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTrqAcrg3nStj3bf8pupMPsT25GdfAAZUMLg&s', tex: 'Dosa' },
    { id: 13, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZTKOMDl_YfD0t2HtxZoO-Kky4AgvjK31v_2y0CwsEN40lXdQ1WvQiStzbnDM0NM9I0rA&usqp=CAU', tex: 'Shawarma' },
    { id: 14, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE5R_a8UaWkqeHY_eR1_wxLjhDIpGqRjhWJvfMiIuQvnidND0NpubM4s_mYY9O1rCJ6Gk&usqp=CAU', tex: 'Rolls' },
    { id: 15, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmmHNiPEGkXJx25kt7G3fTcvRraU0cp2qwGKvX6QUfz5N9C0jTX1AO_M0StlqYhC7vYiU&usqp=CAU', tex: 'Idli' },
    { id: 16, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEdbemIuDccPfY9Jb9bj8hr1vc5dCvKCKvPw&s', tex: 'Paratha' },
    { id: 17, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2m83yPLcR9kAS2YLi7oHvDmuslHLf357-evchAGb3FiAx2ufQQcQ0vn30FspcbijShoQ&usqp=CAU', tex: 'Noodles' },
    { id: 18, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8GeDUueYUa-OnHU2rZJ-pNTlOSmowmEj4Zjp-fyQd4-ndRI5lxM5jU2cpwVM-CJHaeY4&usqp=CAU', tex: 'Pasta' },
    { id: 19, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpsuHiDQBDWYjV8WIJi_wYY8z7mnwTkVAoYPR8DDXCZnRFp6n8Lo-KW9A71cI-vM4mFaM&usqp=CAU', tex: 'Bath' },
    { id: 20, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsUDBkaJsGG77TCVMktIUHe25qzNwTh4SbtrhmsJSpWu_yWgy1yAMoFfum7FIiGA14e18&usqp=CAU', tex: 'Chinese' },
];
export default function Dineoutlocations({ navigation }) {
    const [selectedTab, setSelectedTab] = useState('Sort');
    const [selectedSort, setSelectedSort] = useState('Relevance (Default)');
    const [isFilterModalVisible, setFilterModalVisible] = useState(false);
    const [modalsortVisible, setModalsortVisible] = useState(false);
    const [selectedsortOption, setSelectedsortOption] = useState('Relevance (Default)');
    const flatListRef = useRef(null);
    const tabs = [
        'Sort',
        'Food in 10 mins',
        'Offers',
        'Ratings',
        'Cost for two',
        'Veg/Non-Veg',
        'Cuisines',
    ];

    const sortOptions = [
        'Relevance (Default)',
        'Delivery Time',
        'Rating',
        'Cost: Low to High',
        'Cost: High to Low',
    ];

    const foodOptions = [
        'Food in 10 mins',
    ];

    const offerOptions = [
        'Offers',
    ];

    const ratingOptions = [
        'Ratings 4.5+',
        'Ratings 4.0+',
        'Ratings 3.5+',
    ];

    const costOptions = [
        'Rs.300-Rs.600',
        'Less than Rs.300',
        'Greater than Rs.600',
    ];

    const vegNonVegOptions = [
        'Pure Veg',
        'Non Veg',
    ];

    const cuisinesOptions = [
        'American', 'Andhra', 'Arbian', 'Asian', 'Bakery', 'Bengali', 'Beverages', 'Biryani',
        'Bubble Tea', 'Burgers', 'Cafe', 'Cakes', 'Cakes and Pastries', 'Chaat', 'Chinese',
        'Continental', 'Desserts', 'Fast Food', 'Grill', 'Haleem', 'Healthy Food', 'Home Food',
        'Hyberabadi', 'Ice Cream', 'Ice Cream Cakes', 'Indian', 'Italian', 'Italian-American',
        'Jain', 'Jucies', 'Kebabs', 'Korean', 'Lucknowi', 'Mexican', 'Momos', 'Mughlai',
        'Navratri Special', 'North Eastern', 'North Indian', 'Pastas', 'Pizzas', 'Persian',
        'Pizzas', 'Punjabi', 'Rolls', 'Rolls & Wraps', 'Salads', 'Snacks', 'South Indian',
        'Street Food', 'Sweets', 'Tandoor', 'Tandoori', 'Thai', 'Thalis', 'Tibetan', 'Waffle',
        'Sandwich', 'Shawarma', 'Wrap',
    ];
    const isAnyFilterSelected = () => {
        return (
            selectedSort !== sortOptions[0] ||
            selectedTab !== foodOptions[0] ||
            selectedTab !== offerOptions[0] ||
            selectedTab !== costOptions[0] ||
            selectedTab !== vegNonVegOptions[0] ||
            selectedTab !== cuisinesOptions[0]
        );
    };
    const getRandomImages = (count = 3) => {
        const shuffled = imagePool.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };
    const renderitem = ({ item }) => {
        return (
            <TouchableOpacity style={{ alignItems: 'center', marginRight: 15, paddingBottom: 50, bottom: 10 }}>
                <Image source={{ uri: item.image }} style={{ borderRadius: 50, height: 50, width: 50 }} />
                <Text style={{ fontSize: 14, marginTop: 4, fontWeight: '600' }}>{item.tex}</Text>
            </TouchableOpacity>
        );
    }
    const restaurantData = restaurantNames.map((name, i) => ({
        id: `${i + 1}`,
        name,
        address: restaurantAddresses[i],
        images: getRandomImages(),
        offer: 'Items at Rs.119',
    }));
    const handleScroll = (event) => {
        const scrollY = event.nativeEvent.contentOffset.y;
        setShowBackToTop(scrollY > 300);
    };
    const Card = ({ name, address, images = [], offer }) => {
        const [isFav, setIsFav] = useState(false);
        return (
            <TouchableOpacity onPress={() => navigation.navigate('Dineoutpaybill')}>
                <View style={{ margin: 10, borderRadius: 10, backgroundColor: '#fff', elevation: 5, overflow: 'hidden', top: 20 }}>
                    {/* Image Swiper */}
                    <Swiper
                        autoplay
                        autoplayTimeout={3}
                        loop
                        showsPagination
                        dotColor="#ccc"
                        activeDotColor="#06402B"
                        style={{ height: 180 }}
                    >
                        {Array.isArray(images) && images.map((img, index) => (
                            <Image
                                key={index}
                                source={{ uri: img }}
                                style={{ height: 180, width: width }}
                                resizeMode="cover"
                            />
                        ))}
                    </Swiper>
                    {/* Top Right Icons */}
                    <View style={{ position: 'absolute', right: 10, top: 10, flexDirection: 'row', alignItems: 'center' }}>
                        <TouchableOpacity onPress={() => setIsFav(!isFav)}>
                            <Icons
                                name={isFav ? 'heart' : 'heart-outline'}
                                size={24}
                                color={isFav ? 'red' : 'white'}
                                style={{ marginRight: 10 }}
                            />
                        </TouchableOpacity>
                        <Icons name="dots-vertical" size={20} color="white" />
                    </View>

                    {/* Restaurant Name */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                        <Icons name="silverware-fork-knife" size={20} color="black" />
                        <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 10 }}>{name}</Text>
                    </View>

                    {/* Address */}
                    <Text style={{ fontSize: 14, color: 'grey', marginLeft: 10, marginBottom: 5 }}>{address}</Text>

                    {/* Divider */}
                    <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 10, marginVertical: 5 }} />

                    {/* Offer Section */}
                    <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                        <Icons name="tag-outline" size={20} color="green" />
                        <Text style={{ fontSize: 14, color: 'green', marginLeft: 5 }}>{offer}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <PaperProvider>
            <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
                <View style={{ flex: 1, backgroundColor: '#fff' }}>
                    <View style={{ backgroundColor: MD2Colors.grey100, paddingTop:50, paddingHorizontal: 15, borderBottomLeftRadius: 15, borderBottomRightRadius: 15,height:250}}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                            <IconButton icon={'arrow-left'} iconColor='white' size={24} style={{ backgroundColor: MD2Colors.blueGrey50, borderRadius: 30 }} onPress={() => navigation.goBack()} />
                            <IconButton icon={'magnify'} iconColor='white' size={24} style={{ backgroundColor: MD2Colors.blueGrey50, borderRadius: 30 }} onPress={() => navigation.navigate('Dineoutoffersearch')} />
                        </View>
                        <View>
                            <Text style={{ fontSize: 25, fontWeight: '700', marginBottom: 12 }}>
                                Cuisines
                            </Text>
                            <FlatList
                                data={Data}
                                keyExtractor={(item) => item.id}
                                renderItem={renderitem}
                                horizontal={true}
                                showsHorizontalScrollIndicator={true}
                                contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 20 }}
                            />
                        </View>
                    </View>
                    <SafeAreaView style={{ flex: 1 }}>
                        <View style={{ position: 'absolute', left: 0, right: 0, paddingHorizontal: 10 }}>
                            <ScrollView horizontal={true} showsHorizontalScrollIndicator={true} contentContainerStyle={{ paddingVertical: 10 }}>
                                <View style={{ flexDirection: 'row' }}>
                                    {[
                                        { label: 'Filter', icon: 'filter-variant', onPress: () => setFilterModalVisible(true) },
                                        { label: 'Sort by', icon: 'chevron-down', onPress: () => setModalsortVisible(true) },
                                        { label: 'BOLT Food in 10 mins' },
                                        { label: 'Offers' },
                                        { label: 'Ratings 4.0+' },
                                        { label: 'Rs.300-Rs.600' },
                                        { label: 'Less than Rs.300' },
                                        { label: 'Pure Veg' },
                                        { label: 'Cuisines', icon: 'chevron-down' },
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
                            style={{ margin: 0 }}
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

                                            {selectedTab === 'Food in 10 mins' && (
                                                <View>
                                                    <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                                                    {foodOptions.map((option, index) => (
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

                                            {selectedTab === 'Offers' && (
                                                <View>
                                                    <Text style={{ fontSize: 18 }}>RESTAURANTSWITH</Text>
                                                    {offerOptions.map((option, index) => (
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

                                            {selectedTab === 'Cuisines' && (
                                                <View>
                                                    <Text style={{ fontSize: 18 }}>FILTERBY CUISINES</Text>
                                                    <ScrollView>
                                                        {cuisinesOptions.map((option, index) => (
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
                                                    </ScrollView>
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
                                                setSelectedSort(foodOptions[0]);
                                                setSelectedSort(offerOptions[0]);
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
                        style={{ margin: 0 }}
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
                    <Image source={require('../Images/off.jpg')} style={{ width: '100%', height: 150, marginTop: 80 }} />
                    <FlatList
                        ref={flatListRef}
                        data={restaurantData}
                        keyExtractor={(item) => `restaurant-${item.id}`}
                        renderItem={({ item }) => (
                            <TouchableOpacity onPress={() => navigation.navigate('Dineoutpaybill')}>
                                <Card
                                    name={item.name}
                                    address={item.address}
                                    images={item.images}
                                    offer={item.offer}
                                />
                            </TouchableOpacity>
                        )}
                        contentContainerStyle={{ paddingBottom: 200 }}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                    />
                    <View style={{ backgroundColor: MD2Colors.grey100 }}>
                        <View style={{ marginTop: 95, marginLeft: 25, textAlign: 'left' }}>
                            <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold' }}>Live</Text>
                            <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold', marginBottom: 30 }}>it up!</Text>
                        </View>
                        <Text style={{ color: MD2Colors.grey500, fontSize: 16, marginLeft: 25, marginBottom: 80 }}>Carfted with Love in Begaluru, India</Text>
                    </View>
                </View>
            </ScrollView>
        </PaperProvider>
    );
};
