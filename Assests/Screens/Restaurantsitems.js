import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, TextInput, Share } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Swiper from 'react-native-swiper';
import YoutubePlayer from 'react-native-youtube-iframe';
export default function Restaurantsitems({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [vegToggle, setVegToggle] = useState(false);
    const [nonVegToggle, setNonVegToggle] = useState(false);
    const [isFastDelivery, setFastDelivery] = useState(false);
    const [isRated, setRated] = useState(false);
    const [isBestseller, setBestseller] = useState(false);
    const [isMenuModalVisible, setMenuModalVisible] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [topRightMenuVisible, setTopRightMenuVisible] = useState(false);
    const [isFavourite, setIsFavourite] = useState(false);
    const [qrModalVisible, setQrModalVisible] = useState(false);
    const [addmodalVisible, setaddModalVisible] = useState(false);
    const [crust, setCrust] = useState("New Hand Tossed");
    const [size, setSize] = useState("Large Plus");
    const [selectedRestaurant, setSelectedRestaurant] = useState({
        name: 'The Great Indian Kitchen',
        address: '123 Food Street, Downtown, City, Country',
        phone: '9876543210',
    });
    const groupInviteMessage = `Join our group order! Scan the QR code or use this link to add your part and order together.`;
    const crustOptions = [
        "New Hand Tossed",
        "Cheese Burst",
        "Thin Crust",
    ];
    const sizeOptions = [
        { label: "Small", price: 399 },
        { label: "Medium", price: 599 },
        { label: "Large Plus", price: 799 },
    ];
    const shareAddress = async () => {
        try {
            await Share.share({
                message: `${selectedRestaurant.name}\n${selectedRestaurant.address}\nPhone: ${selectedRestaurant.phone || 'N/A'}`,
            });
            setTopRightMenuVisible(false);
        } catch (error) {
            Alert.alert('Error', 'Failed to share restaurant address');
        }
    };
    const handleAddToFavourites = () => {
        setIsFavourite(prev => !prev);
        setTopRightMenuVisible(false);
    };
    const handleShowQrCode = () => {
        setQrModalVisible(true);
    };
    const handleStartOrdering = () => {
        setQrModalVisible(false);
    };
    const handleShareLink = async () => {
        try {
            await Share.share({
                message: groupInviteMessage,
            });
            setModalVisible(false);
            setQrModalVisible(false);
        } catch (error) {
            Alert.alert('Error', 'Failed to share QR code link');
        }
    };
    const showAlert = () => {
        Alert.alert(
            "Allow Microphone Access for Voice Search",
            "It'll helps us translate your voice to search within Swiggy",
            [
                {
                    text: "Deny",
                    onPress: () => console.log("Microphone Access Denied"),
                    style: "cancel",
                },
                {
                    text: "Allow",
                    onPress: () => console.log("Microphone Access Allowed"),
                    style: "default",
                }
            ],
            { cancelable: true }
        );
    };
    const foodItems = [
        {
            name: 'Chicken Fry Biryani',
            price: '₹389',
            rating: '4.5 (717)',
            desc: 'Hot&spicy tender chicken is layered in a uniqu...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA7jDEXQ863xNMbFoZuo2kBdM3EY568hfnPQ&s',
        },
        {
            name: 'Prawn Fry Biryani',
            price: '₹479',
            rating: '4.5 (90)',
            desc: 'A tantalizing blend of fragrant rice and su...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1o3u5qIWnYWzFCC7Gi8WVLk8BSjAQFG3bTQ&s',
        },
        {
            name: 'Mutton Fry Biryani',
            price: '₹499',
            rating: '4.6 (180)',
            desc: 'Succulent mutton with rich spices...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZqZQy3Gtn3ij25zmcjGuaNMOsBn_UBhcDWg&s',
        },
        {
            name: 'Fish Fry Biryani',
            price: '₹459',
            rating: '4.4 (132)',
            desc: 'Perfectly fried fish in flavorful rice...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrbm-AL4uPqie0hFGXPqHcugt1FvEYkFEPbg&s',
        },
        {
            name: 'Egg Biryani',
            price: '₹299',
            rating: '4.3 (340)',
            desc: 'Egg masala layered with basmati rice...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMWOx2qR0ACewpZwRUWbWQKyfdWcUgBliXpA&s',
        },
        {
            name: 'Special Chicken Biryani',
            price: '₹429',
            rating: '4.7 (250)',
            desc: 'Loaded with masala and juicy chicken...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuaE1-Y2zKwKIumTUTI5AhoC28iqCF7uB3qw&s',
        },
        {
            name: 'Keema Biryani',
            price: '₹389',
            rating: '4.2 (140)',
            desc: 'Minced meat biryani with signature flavors...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfaJyQWS_RZ6UmeN5ddCHaIDK2o_qJgCObQo_koDaLGTqub0lmOmJwYPTvS7lgpz4xsHk&usqp=CAU',
        },
        {
            name: 'Chicken 65 Biryani',
            price: '₹419',
            rating: '4.6 (200)',
            desc: 'Spicy Chicken 65 on top of flavorful rice...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc9CW-rXPSVvoI0wnqfq9iru0azt1T3sxFQw&s',
        },
        {
            name: 'Boneless Chicken Biryani',
            price: '₹399',
            rating: '4.4 (160)',
            desc: 'Easy-to-eat boneless chicken biryani...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_aE3CodvhbJM1eMKB_XCede3SW_VEVigosA&s',
        },
        {
            name: 'Andhra Chicken Biryani',
            price: '₹459',
            rating: '4.5 (230)',
            desc: 'Spicy Andhra-style biryani with bold flavor...',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9H3L-u9w_p2n0x8qm7W5rP8WllFz-9ICSew&s',
        }
    ];
    const featuredItems = [
        {
            id: '1',
            title: 'Burgerito',
            subtitle: 'Burgers, American, Salad...',
            rating: 4.3,
            time: '30–35 mins',
            offer: 'FLAT DEAL ₹125 OFF ABOVE ₹299',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS43MswO56O_8Hlo7ZB1CCJ3zWMITSuOf47vM34f05cZu2RxWq_K1-h6ZVah6Kf2VW3Op4&usqp=CAU' },
        },
        {
            id: '2',
            title: 'Ben & Jacks',
            subtitle: 'Fast Food',
            rating: 4.4,
            time: '30–35 mins',
            offer: '40% OFF UPTO ₹80',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE6dF8OPYt1ZjbsCNFPdWqpAhVR6jrNacq0g&s' },
        },
        {
            id: '3',
            title: 'Midway',
            subtitle: 'Biryani, Tandoori...',
            rating: 4.0,
            time: '30–35 mins',
            offer: '30% OFF UPTO ₹75',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzIdWE5oxDRRS6jibTTcPKIgv2gSeOWMivHVyhY_dmaG-b3sb2QV74rkEkwaOVLichpa0&usqp=CAU' },
        },
        {
            id: '4',
            title: 'Spice Hub',
            subtitle: 'Indian, North Indian',
            rating: 4.5,
            time: '25–30 mins',
            offer: '50% OFF UPTO ₹100',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd-qbWiLlR_NGDQvFH3VoWlxsCItof2cn-fR7_IMFy42G5M-lnQ79EtCyHYmTZymNiGqo&usqp=CAU' },
        },
        {
            id: '5',
            title: 'Pizza Den',
            subtitle: 'Pizza, Italian',
            rating: 4.2,
            time: '30–40 mins',
            offer: 'Buy 1 Get 1 Free',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCKqzrE2hZnTGh65h_SlXd8X8V75HXdXC3Eg&s' },
        },
        {
            id: '6',
            title: 'Wrap World',
            subtitle: 'Wraps, Snacks',
            rating: 4.1,
            time: '20–25 mins',
            offer: '₹99 Wrap Deal',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqEzOV0F2FUVkmj6pcFqKan1lUyWO__rMsEA&s' },
        },
        {
            id: '7',
            title: 'Healthy Bites',
            subtitle: 'Healthy, Salads',
            rating: 4.6,
            time: '15–20 mins',
            offer: '30% OFF UPTO ₹60',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAGaEAf45WQo2PBWKVecJyWLRM_ye1_MRFJo1Hc-xwAkCVfQe3DbHJOBOw8T9g4Rr7FqU&usqp=CAU' },
        },
        {
            id: '8',
            title: 'Sizzler Spot',
            subtitle: 'Grill, Continental',
            rating: 4.3,
            time: '35–40 mins',
            offer: '20% OFF',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSX5DIxqXxiIIWTFAjAH9oZsQ6eVJlmPm9RQ&s' },
        },
        {
            id: '9',
            title: 'Chowmein Co.',
            subtitle: 'Chinese, Asian',
            rating: 4.0,
            time: '30–35 mins',
            offer: '30% OFF ABOVE ₹200',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9NLLv8OP2IVrbUM06UQu33rpt_EohU0WjsQ&s' },
        },
        {
            id: '10',
            title: 'Taco Town',
            subtitle: 'Mexican, Tacos',
            rating: 4.2,
            time: '25–30 mins',
            offer: 'Taco Combo @ ₹149',
            image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKQRh-S4gU860R7D-PXat8nLoAohUv3XrBhA&s' },
        },
    ];
    const toggleVeg = () => setVegToggle(!vegToggle);
    const toggleNonVeg = () => setNonVegToggle(!nonVegToggle);
    const renderItem = ({ item }) => (
        <View style={{
            width: 200,
            marginRight: 15,
            borderRadius: 12,
            backgroundColor: '#fff',
            padding: 10,
            shadowColor: '#000',
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 3,
        }}>
            <Image source={item.image} style={{ width: '100%', height: 100, borderRadius: 10 }} />
            <Text style={{ fontWeight: 'bold', marginTop: 8 }}>{item.offer}</Text>
            <Text style={{ fontSize: 16, fontWeight: '600', marginTop: 4 }}>{item.title}</Text>
            <Text style={{ fontSize: 14, color: '#555', marginTop: 2 }}>⭐ {item.rating} • {item.time}</Text>
            <Text style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{item.subtitle}</Text>
        </View>
    );
    const PizzaModal = ({ visible, onClose }) => {
        const [quantity, setQuantity] = useState(1);

        return (
            <Modal visible={visible} transparent animationType="slide">
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'flex-end',
                        backgroundColor: 'rgba(0,0,0,0.4)',
                    }}
                >
                    <View
                        style={{
                            backgroundColor: '#f2f1f6',
                            borderTopLeftRadius: 24,
                            borderTopRightRadius: 24,
                            padding: 16,
                        }}
                    >
                        {/* Header */}
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: 16,
                            }}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Image
                                    source={{ uri: 'https://via.placeholder.com/50' }}
                                    style={{
                                        width: 50,
                                        height: 50,
                                        borderRadius: 8,
                                        marginRight: 12,
                                    }}
                                />
                                <Text style={{ fontSize: 16, fontWeight: '600' }}>
                                    Big Big 6in1 Pizza - Veg
                                </Text>
                            </View>
                            <TouchableOpacity onPress={onClose}>
                                <Icons name="close" size={22} color="#333" />
                            </TouchableOpacity>
                        </View>
                        <View>
                            {/* Crust */}
                            <Text style={{ fontWeight: '600', marginBottom: 6 }}>Crust</Text>
                            <RadioButton.Group onValueChange={newValue => setCrust(newValue)} value={crust}>
                                <View style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 16 }}>
                                    {crustOptions.map(option => (
                                        <TouchableOpacity
                                            key={option}
                                            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 }}
                                            onPress={() => setCrust(option)}
                                        >
                                            <Text style={{ fontSize: 15 }}>{option}</Text>
                                            <RadioButton value={option} color='#FC8019'/>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </RadioButton.Group>

                            {/* Size */}
                            <Text style={{ fontWeight: '600', marginBottom: 6 }}>Size</Text>
                            <RadioButton.Group onValueChange={newValue => setSize(newValue)} value={size}>
                                <View style={{ backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 24 }}>
                                    {sizeOptions.map(({ label, price }) => (
                                        <TouchableOpacity
                                            key={label}
                                            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 }}
                                            onPress={() => setSize(label)}
                                        >
                                            <Text style={{ fontSize: 15 }}>{label} (₹{price})</Text>
                                            <RadioButton value={label} color='#FC8019'/>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </RadioButton.Group>
                        </View>
                        {/* Bottom Row */}
                        <View
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                backgroundColor: '#fff',
                                borderTopLeftRadius: 12,
                                borderTopRightRadius: 12,
                                paddingVertical: 12,
                                paddingHorizontal: 16,
                            }}
                        >
                            {/* Quantity Selector */}
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderRadius: 10,
                                    borderColor: '#ddd',
                                    borderWidth: 1,
                                    paddingHorizontal: 10,
                                    paddingVertical: 6,
                                    backgroundColor: '#fff',
                                    elevation: 2,
                                }}
                            >
                                <TouchableOpacity
                                    onPress={() => setQuantity(Math.max(1, quantity - 1))}
                                >
                                    <Icons name="minus" size={18} color="green" />
                                </TouchableOpacity>
                                <Text style={{ marginHorizontal: 10 }}>{quantity}</Text>
                                <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
                                    <Icons name="plus" size={18} color="green" />
                                </TouchableOpacity>
                            </View>

                            {/* Add Item Button */}
                            <TouchableOpacity
                                style={{
                                    backgroundColor: '#24a547',
                                    borderRadius: 10,
                                    paddingHorizontal: 18,
                                    paddingVertical: 12,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                }}
                                onPress={onClose} // Or add any other logic here
                            >
                                <Text style={{ color: 'white', fontWeight: '600', fontSize: 15 }}>
                                    Add Item | ₹799{' '}
                                    <Text
                                        style={{
                                            textDecorationLine: 'line-through',
                                            fontWeight: '400',
                                            color: '#d8fddc',
                                        }}
                                    >
                                        ₹1394
                                    </Text>
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    };
    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
                <View style={{ backgroundColor: '#000', padding: 15, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <IconButton icon={'arrow-left'} size={26} iconColor='white' style={{ top: 25, right: 5 }} onPress={() => navigation.goBack()} />
                        <View style={{ flexDirection: 'row', left: 25 }}>
                            <TouchableOpacity style={{ borderWidth: 1, borderColor: 'white', borderRadius: 20, height: 40, marginTop: 30 }} onPress={() => setModalVisible(true)}>
                                <View style={{ flexDirection: 'row' }}>
                                    <IconButton icon={'account-plus-outline'} size={20} iconColor='white' style={{ right: 5 }} />
                                    <Text style={{ color: 'white', fontSize: 15, top: 10, right: 10 }}>GROUP ORDER</Text>
                                </View>
                            </TouchableOpacity>
                            <IconButton icon={'dots-vertical'} size={26} iconColor='white' style={{ right: 5, top: 23 }} onPress={() => setTopRightMenuVisible(true)} />
                        </View>
                    </View>
                    <Modal
                        transparent
                        animationType="slide"
                        visible={modalVisible}
                        onRequestClose={() => setModalVisible(false)}
                    >
                        <View
                            style={{
                                flex: 1,
                                backgroundColor: 'rgba(0,0,0,0.6)',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <View
                                style={{
                                    width: '85%',
                                    backgroundColor: '#fff',
                                    borderRadius: 20,
                                    padding: 20,
                                    alignItems: 'center',
                                    position: 'relative',
                                }}
                            >
                                <TouchableOpacity
                                    onPress={() => setModalVisible(false)}
                                    style={{
                                        position: 'absolute',
                                        top: 15,
                                        right: 15,
                                        zIndex: 1,
                                    }}
                                >
                                    <IconButton
                                        icon={'close'}
                                        size={22}
                                        iconColor="black"
                                        style={{ backgroundColor: 'white', borderRadius: 30 }}
                                    />
                                </TouchableOpacity>

                                <View style={{ width: '100%', height: 200 }}>
                                    <YoutubePlayer height={200} play={true} videoId={'_6HAC74epJM'} />
                                </View>

                                <View style={{ alignSelf: 'flex-start', margin: 10 }}>
                                    <Text
                                        style={{ fontSize: 17, color: 'grey', marginVertical: 10, textAlign: 'left' }}
                                    >
                                        Team up and order
                                    </Text>
                                    <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 20 }}>
                                        Invite Everyone{'\n'}Build cart together.{'\n'}Review & place single order
                                    </Text>
                                </View>

                                <TouchableOpacity
                                    style={{
                                        backgroundColor: 'orange',
                                        paddingVertical: 12,
                                        paddingHorizontal: 70,
                                        borderRadius: 10,
                                        marginBottom: 15,
                                    }}
                                    onPress={handleShowQrCode}
                                >
                                    <Text style={{ color: 'white', fontSize: 16 }}>SHOW QR CODE</Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={handleShareLink}>
                                    <Text style={{ color: 'orange', fontSize: 18 }}>Share a Link</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>

                    {/* QR Code Modal */}
                    <Modal
                        transparent
                        animationType="slide"
                        visible={qrModalVisible}
                        onRequestClose={() => setQrModalVisible(false)}
                    >
                        <View
                            style={{
                                flex: 1,
                                backgroundColor: 'rgba(0,0,0,0.6)',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <View
                                style={{
                                    width: '85%',
                                    backgroundColor: '#fff',
                                    borderRadius: 20,
                                    padding: 20,
                                    position: 'relative',
                                    alignItems: 'center',
                                }}
                            >
                                {/* Top Row: Text left + Close button right */}
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        width: '100%',
                                        marginBottom: 20,
                                    }}
                                >
                                    <Text style={{ fontSize: 16, fontWeight: '600', flex: 1 }}>
                                        {"Let's get your part started!\nShare QR code with others to start group order"}
                                    </Text>

                                    <TouchableOpacity onPress={() => setQrModalVisible(false)}>
                                        <IconButton
                                            icon={'close'}
                                            size={22}
                                            iconColor="black"
                                            style={{ backgroundColor: 'white', borderRadius: 30 }}
                                        />
                                    </TouchableOpacity>
                                </View>

                                {/* QR Code placeholder */}
                                <View
                                    style={{
                                        width: 180,
                                        height: 180,
                                        backgroundColor: '#eee',
                                        marginBottom: 25,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text style={{ color: '#999' }}>QR CODE HERE</Text>
                                    {/* Replace above with actual QRCode component */}
                                </View>

                                {/* Start Ordering button */}
                                <TouchableOpacity
                                    onPress={handleStartOrdering}
                                    style={{
                                        backgroundColor: 'orange',
                                        paddingVertical: 14,
                                        paddingHorizontal: 70,
                                        borderRadius: 10,
                                        marginBottom: 15,
                                        width: '100%',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
                                        Start Ordering
                                    </Text>
                                </TouchableOpacity>

                                {/* Share a Link button */}
                                <TouchableOpacity onPress={handleShareLink}>
                                    <Text style={{ color: 'orange', fontSize: 18 }}>Share a Link</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </Modal>
                    <Modal
                        transparent
                        visible={topRightMenuVisible}
                        animationType='fade'
                        onRequestClose={() => setTopRightMenuVisible(false)}
                    >
                        <TouchableOpacity
                            style={{ flex: 1 }}
                            activeOpacity={1}
                            onPress={() => setTopRightMenuVisible(false)}
                        >
                            <View style={{
                                position: 'absolute',
                                top: 60,
                                right: 10,
                                backgroundColor: 'black',
                                padding: 10,
                                borderRadius: 10,
                                width: 170
                            }}>
                                <TouchableOpacity
                                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
                                    onPress={handleAddToFavourites}
                                >
                                    <IconButton
                                        icon={isFavourite ? 'heart' : 'heart-outline'}
                                        size={20}
                                        iconColor={isFavourite ? 'red' : 'white'}
                                    />
                                    <Text style={{ color: 'white', fontSize: 16 }}>
                                        {isFavourite ? 'Unfavourite' : 'Favourite'}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}
                                    onPress={shareAddress}
                                >
                                    <IconButton icon={'share-variant'} size={20} iconColor="white" />
                                    <Text style={{ color: 'white', fontSize: 16 }}>Share</Text>
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    </Modal>
                    <View style={{ backgroundColor: '#fff', padding: 15, borderRadius: 15, marginTop: 20, margin: 10, height: 180 }}>
                        <Text style={{ color: '#1a73e8', fontWeight: 'bold' }}>Swiggy Seal</Text>
                        <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 5 }}>Mayabazar Restaurant</Text>
                        <Text style={{ color: 'gray', marginTop: 2 }}>10 mins | Dwaraka Nagar</Text>
                        <Divider style={{ height: 1, width: '95%', top: 10 }} />
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                            <Swiper
                                showsButtons={false}
                                autoplay={true}
                                loop={true}
                                dotColor={MD2Colors.grey100}
                                activeDotColor="#1a73e8"
                                dotStyle={{ width: 10, height: 10, borderRadius: 5, margin: 5 }}
                                paginationStyle={{
                                    top: '20%',
                                    left: '80%',
                                    transform: [{ translateY: -50 }],
                                }}
                            >
                                <View style={{ height: 50, top: 10 }}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Swiggy Sixes ₹166 off</Text>
                                    <Text style={{ fontSize: 14, color: '#777' }}>UNLOCKS WITH EVERY SIX HIT</Text>
                                </View>
                                <View style={{ height: 50, top: 10 }}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Flat 15% Off</Text>
                                    <Text style={{ fontSize: 14, color: '#777' }}>USE FLASHDEAL | ABOVE ₹299</Text>
                                </View>
                                <View style={{ height: 50, top: 10 }}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Extra 20% off</Text>
                                    <Text style={{ fontSize: 14, color: '#777' }}>APPLICABLE OVER ABOVE COUPNS</Text>
                                </View>
                                <View style={{ height: 50, top: 10 }}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>10% Cashback</Text>
                                    <Text style={{ fontSize: 14, color: '#777' }}>NO COUPON REQUIRED ON ABOVE</Text>
                                </View>
                                <View style={{ height: 50, top: 10 }}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Free Delivery</Text>
                                    <Text style={{ fontSize: 14, color: '#777' }}>ON ORDERS ABOVE ₹199</Text>
                                </View>
                            </Swiper>
                        </View>
                    </View>
                </View>
                <View style={{ backgroundColor: 'white' }}>
                    <Searchbar placeholder="Search for dishes " onChangeText={setSearchQuery} value={searchQuery} style={{ borderRadius: 15, backgroundColor: MD2Colors.grey100, width: 390, alignSelf: 'center', borderColor: "grey", marginTop: 20 }} />
                    <IconButton icon="microphone" size={24} iconColor={MD2Colors.orange500} style={{ marginLeft: 360, bottom: 55 }} onPress={showAlert}></IconButton>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={{ marginVertical: 15, paddingLeft: 15, bottom: 40 }}
                    >
                        <TouchableOpacity
                            style={{
                                padding: 8,
                                borderWidth: 1,
                                borderColor: '#ccc',
                                borderRadius: 30,
                                marginRight: 10,
                                width: '15%', height: 40

                            }}
                        >
                            <ToggleButton
                                icon={vegToggle ? 'toggle-switch' : 'toggle-switch-off-outline'}
                                value="veg"
                                onPress={toggleVeg}
                                size={32}
                                iconColor={vegToggle ? '#4CAF50' : '#F44336'}
                                style={{
                                    backgroundColor: 'white',
                                    width: '100%',
                                    height: 30,
                                }}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{
                                padding: 8,
                                borderWidth: 1,
                                borderColor: '#ccc',
                                borderRadius: 30,
                                marginRight: 10,
                                width: '15%', height: 40

                            }}
                        >
                            <ToggleButton
                                icon={nonVegToggle ? 'toggle-switch' : 'toggle-switch-off-outline'}
                                value="nonveg"
                                onPress={toggleNonVeg}
                                size={32}
                                iconColor={nonVegToggle ? '#F44336' : '#4CAF50'}
                                style={{
                                    backgroundColor: 'white',
                                    width: '100%',
                                    height: 30,
                                }}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setFastDelivery(!isFastDelivery)}
                            style={{
                                paddingHorizontal: 15,
                                paddingVertical: 10,
                                borderWidth: 1,
                                borderColor: isFastDelivery ? '#000' : '#ccc',
                                borderRadius: 30,
                                backgroundColor: 'white',
                                marginRight: 10,
                                width: '33%', height: 40
                            }}
                        >
                            <Text style={{ fontWeight: 'bold' }}>Bolt Food in 10mins</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setRated(!isRated)}
                            style={{
                                paddingHorizontal: 15,
                                paddingVertical: 10,
                                borderWidth: 1,
                                borderColor: isRated ? '#000' : '#ccc',
                                borderRadius: 30,
                                backgroundColor: 'white',
                                marginRight: 10,
                                width: '28%', height: 40
                            }}
                        >
                            <Text style={{ fontWeight: 'bold' }}>Ratings 4.0+</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setBestseller(!isBestseller)}
                            style={{
                                paddingHorizontal: 15,
                                paddingVertical: 10,
                                borderWidth: 1,
                                borderColor: isBestseller ? '#000' : '#ccc',
                                borderRadius: 30,
                                backgroundColor: 'white',
                                marginRight: 10,
                                width: '28%', height: 40
                            }}
                        >
                            <Text style={{ fontWeight: 'bold', textAlign: 'center' }}>Bestseller</Text>
                        </TouchableOpacity>
                    </ScrollView>
                    <Divider style={{ height: 1, width: '95%', margin: 10, marginBottom: 10, bottom: 30 }} />
                    <Text style={{ fontWeight: 'bold', fontSize: 18, marginLeft: 15, marginBottom: 10 }}>Recommended (2)</Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}>
                        <View style={{ width: '45%' }}>
                            <Image
                                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP5lWMNmwR_IsIsltWSquVw4kYcjovuRONyA&s' }}
                                style={{ width: '100%', height: 120, borderRadius: 10 }}
                            />
                            <Text style={{ marginTop: 5 }}>10 mins ⚡</Text>
                            <Text style={{ fontWeight: 'bold' }}>Special Cashew Biryani</Text>
                            <Text>₹419</Text>
                            <TouchableOpacity  onPress={() => setaddModalVisible(true)} style={{ marginTop: 5, padding: 5, borderRadius: 10, borderWidth: 1, borderColor: MD2Colors.grey400, width: '70%', alignSelf: 'center' }}>
                                <Text style={{ textAlign: 'center', color: 'green' }}>ADD</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={{ width: '45%' }}>
                            <Image
                                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6w7HMptNbOuIsDf4yIJquUJEtyRiyFwd2eg&s' }}
                                style={{ width: '100%', height: 120, borderRadius: 10 }}
                            />
                            <Text style={{ marginTop: 5 }}>10 mins ⚡</Text>
                            <Text style={{ fontWeight: 'bold' }}>Special Veg Biryani</Text>
                            <Text>₹359</Text>
                            <TouchableOpacity  onPress={() => setaddModalVisible(true)} style={{ marginTop: 5, padding: 5, borderRadius: 10, borderWidth: 1, borderColor: MD2Colors.grey400, width: '70%', alignSelf: 'center' }}>
                                <Text style={{ textAlign: 'center', color: 'green' }}>ADD</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={{ flex: 1, backgroundColor: '#fff', padding: 10 }}>
                        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
                            Biryani and Pulaos Non Veg (10)
                        </Text>

                        {foodItems.map((item, index) => (
                            <View key={index}>
                                <View style={{ flexDirection: 'row', marginBottom: 20 }}>
                                    <View style={{ flex: 1, paddingRight: 10 }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Text style={{ color: 'red', fontWeight: 'bold', marginRight: 5 }}>
                                                Bestseller
                                            </Text>
                                            <Text style={{ color: 'orange', fontWeight: 'bold' }}>10mins</Text>
                                        </View>
                                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 5 }}>
                                            {item.name}
                                        </Text>
                                        <Text style={{ fontSize: 16, marginTop: 2 }}>{item.price}</Text>
                                        <Text style={{ color: 'green', fontWeight: 'bold', marginTop: 2 }}>
                                            ★ {item.rating}
                                        </Text>
                                        <TouchableOpacity
                                            style={{
                                                borderColor: '#ccc',
                                                borderWidth: 1,
                                                padding: 6,
                                                borderRadius: 8,
                                                marginTop: 6,
                                                alignSelf: 'flex-start',
                                            }}
                                        >
                                            <Text>Save to Eatlist</Text>
                                        </TouchableOpacity>
                                        <Text style={{ color: '#555', marginTop: 4 }}>{item.desc}</Text>
                                    </View>
                                    <View
                                        style={{
                                            width: 140,
                                            borderWidth: 1,
                                            borderColor: 'grey',
                                            borderRadius: 10,
                                            backgroundColor: 'white',
                                            alignItems: 'center',
                                            padding: 10,
                                        }}
                                    >
                                        <Image
                                            source={{ uri: item.image }}
                                            style={{ width: 120, height: 100, borderRadius: 10 }}
                                        />
                                        <TouchableOpacity
                                            style={{
                                                backgroundColor: '#00aa55',
                                                paddingVertical: 6,
                                                paddingHorizontal: 30,
                                                borderRadius: 10,
                                                marginTop: 15,
                                            }}
                                            onPress={() => setaddModalVisible(true)}
                                        >
                                            <Text style={{ color: '#fff', fontWeight: 'bold' }}>ADD</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <View style={{ height: 1, backgroundColor: '#ccc', marginVertical: 10 }} />
                            </View>
                        ))}

                        {/* Show Pizza Modal on ADD button press */}
                        <PizzaModal visible={addmodalVisible} onClose={() => setaddModalVisible(false)} />
                    </View>
                </View>
                <View style={{ padding: 16 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
                        TRY THESE FEATURED RESTAURANTS!
                    </Text>

                    <FlatList
                        data={featuredItems}
                        horizontal
                        keyExtractor={(item) => item.id}
                        renderItem={renderItem}
                        showsHorizontalScrollIndicator={false}
                    />

                    {/* Disclaimer */}
                    <View style={{ marginTop: 30 }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>Disclaimer:</Text>
                        <Text style={{ fontSize: 13, marginBottom: 4 }}>• All prices are set directly by the restaurant.</Text>
                        <Text style={{ fontSize: 13, marginBottom: 4 }}>• All nutritional information is indicative...</Text>
                        <Text style={{ fontSize: 13, marginBottom: 4 }}>• An average adult requires 2,000 kcal...</Text>
                        <Text style={{ fontSize: 13, marginBottom: 4 }}>• Dish details might be AI crafted...</Text>
                        <Text style={{ marginTop: 10, color: '#555' }}>fssai License No. 10120028000094</Text>
                    </View>
                </View>
            </ScrollView>
            <TouchableOpacity
                onPress={() => setMenuModalVisible(true)}
                style={{
                    position: 'absolute',
                    bottom: 20,
                    right: 20,
                    backgroundColor: '#000',
                    width: 70,
                    height: 70,
                    borderRadius: 35,
                    alignItems: 'center',
                    justifyContent: 'center',
                    elevation: 5,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 3,
                    zIndex: 999
                }}
            >
                <Icons name="book-open-page-variant-outline" size={24} color="#fff" />
                <Text style={{ color: '#fff', fontSize: 12 }}>MENU</Text>
            </TouchableOpacity>
            <Modal
                transparent
                animationType="slide"
                visible={isMenuModalVisible}
                onRequestClose={() => setMenuModalVisible(false)}
            >
                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <TouchableOpacity
                        style={{ flex: 1 }}
                        onPress={() => setMenuModalVisible(false)}
                        activeOpacity={1}
                    >
                        {/* Transparent area to close modal */}
                    </TouchableOpacity>
                    <View style={{
                        position: 'absolute',
                        right: 10,
                        bottom: 20,
                        width: '70%',
                        height: '40%',
                        backgroundColor: '#000',
                        borderRadius: 20,
                        paddingVertical: 20,
                        paddingHorizontal: 15,
                        overflow: 'hidden',
                        elevation: 10
                    }}>
                        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 10 }}>
                            {[
                                "Items at ₹139",
                                "Items at ₹169",
                                "Items at ₹259",
                                "Recommended",
                                "Burgers and Tacos",
                                "Side Snacks",
                                "Exclusive Deals(Save upto 47%)",
                                "Friends & Family Combo(Save upto 20%)"
                            ].map((label, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={{
                                        padding: 12,
                                        borderRadius: 8,
                                        marginBottom: 10,
                                    }}
                                    onPress={() => {
                                        // You can handle scroll-to-section logic here
                                        setMenuModalVisible(false);
                                    }}
                                >
                                    <Text style={{ color: '#fff', fontSize: 16 }}>{label}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>
            </Modal>

        </View>
    );
};