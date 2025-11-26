import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Modal,
    TextInput,
    Alert,
    Share,
} from 'react-native';
import { Searchbar,Divider} from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Addressscreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');

    // Manage addresses state
    const [addresses, setAddresses] = useState([
        {
            id: '1',
            label: 'Home',
            address:
                'U, U, Sadaram Complex, Bowdra Ring Rd, Railway Colony, Marripalem, Visakhapatnam, Andhra Pradesh 530009, India',
            distance: '6.1 km',
            type: 'home',
            phone: '9390836949',
        },
    ]);

    // Modal controls
    const [addModalVisible, setAddModalVisible] = useState(false);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [optionsModalVisible, setOptionsModalVisible] = useState(false);

    // Current selected address for edit/options
    const [selectedAddress, setSelectedAddress] = useState(null);

    // Form fields for Add/Edit
    const [labelInput, setLabelInput] = useState('');
    const [addressInput, setAddressInput] = useState('');
    const [phoneInput, setPhoneInput] = useState('');
    const [typeInput, setTypeInput] = useState('home');

    // Open Add Modal (reset inputs)
    const openAddModal = () => {
        setLabelInput('');
        setAddressInput('');
        setPhoneInput('');
        setTypeInput('home');
        setAddModalVisible(true);
    };

    // Confirm Add Address
    const confirmAddAddress = () => {
        if (!labelInput.trim() || !addressInput.trim() || !phoneInput.trim()) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }
        const newId = (Math.max(0, ...addresses.map((a) => parseInt(a.id))) + 1).toString();
        const newAddress = {
            id: newId,
            label: labelInput,
            address: addressInput,
            phone: phoneInput,
            type: typeInput,
            distance: null,
        };
        setAddresses([...addresses, newAddress]);
        setAddModalVisible(false);
    };

    // Open Edit Modal and populate fields
    const openEditModal = (address) => {
        setSelectedAddress(address);
        setLabelInput(address.label);
        setAddressInput(address.address);
        setPhoneInput(address.phone || '');
        setTypeInput(address.type || 'home');
        setEditModalVisible(true);
    };

    // Confirm Edit Address
    const confirmEditAddress = () => {
        if (!labelInput.trim() || !addressInput.trim() || !phoneInput.trim()) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }
        setAddresses((prev) =>
            prev.map((addr) =>
                addr.id === selectedAddress.id
                    ? { ...addr, label: labelInput, address: addressInput, phone: phoneInput, type: typeInput }
                    : addr
            )
        );
        setEditModalVisible(false);
        setOptionsModalVisible(false);
    };

    // Open Options modal for specific address
    const openOptionsModal = (address) => {
        setSelectedAddress(address);
        setOptionsModalVisible(true);
    };

    // Delete address confirmation + delete
    const deleteAddress = () => {
        Alert.alert(
            'Delete Address',
            'Are you sure you want to delete this address?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setAddresses((prev) => prev.filter((a) => a.id !== selectedAddress.id));
                        setOptionsModalVisible(false);
                    },
                },
            ]
        );
    };

    // Share address
    const shareAddress = async () => {
        try {
            await Share.share({
                message: `${selectedAddress.label}\n${selectedAddress.address}\nPhone: ${selectedAddress.phone || 'N/A'}`,
            });
            setOptionsModalVisible(false);
        } catch (error) {
            Alert.alert('Error', 'Failed to share address');
        }
    };

    // Use current location edit modal trigger
    const openCurrentLocationEdit = () => {
        // For demo, just open edit modal with dummy current location
        const currentLocationAddress = {
            id: 'current_location',
            label: 'Current Location',
            address: 'Your current GPS location address here',
            phone: '',
            type: 'other',
            distance: null,
        };
        openEditModal(currentLocationAddress);
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white'}}>
            <ScrollView style={{ flex: 1, backgroundColor: 'white',marginTop:50}}>
                <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icons name="arrow-left" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 8 }}>
                        Enter your area or apartment name
                    </Text>
                </View>

                {/* Searchbar */}
                <View style={{ paddingHorizontal: 16 }}>
                    <Searchbar
                        placeholder="Try JP Nagar, Siri Gardenia, etc."
                        onChangeText={setSearchQuery}
                        value={searchQuery}
                        style={{
                            borderRadius: 12,
                            backgroundColor: 'white',
                            elevation: 0,
                            marginBottom: 20,
                            borderWidth:1,borderColor:'#ddd'
                        }}
                        inputStyle={{ fontSize: 14 }}
                    />
                </View>

                {/* Use current location */}
                <TouchableOpacity
                    onPress={openCurrentLocationEdit}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: 16,
                        marginBottom: 20,
                    }}
                >
                    <Icons name="crosshairs-gps" size={20} color="#ff5a00" />
                    <Text
                        style={{
                            color: '#ff5a00',
                            fontSize: 16,
                            fontWeight: '500',
                            marginLeft: 10,
                        }}
                    >
                        Use my current location
                    </Text>
                </TouchableOpacity>
                <Divider style={{height:1,color:'#ddd',marginBottom:20,margin:10}}/>
                {/* Add new address */}
                <TouchableOpacity
                    onPress={openAddModal}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: 16,
                        marginBottom: 24,
                    }}
                >
                    <Icons name="plus" size={20} color="#ff5a00" />
                    <Text
                        style={{
                            color: '#ff5a00',
                            fontSize: 16,
                            fontWeight: '500',
                            marginLeft: 10,
                        }}
                    >
                        Add new address
                    </Text>
                </TouchableOpacity>
                <Divider style={{height:1,color:'#ddd',marginBottom:20,margin:10}}/>
                {/* Saved Addresses Header */}
                <Text
                    style={{
                        color: '#757575',
                        fontSize: 15,
                        fontWeight: '600',
                        marginBottom: 10,
                        paddingHorizontal: 16,
                    }}
                >
                    SAVED ADDRESSES
                </Text>

                {/* Saved Address Items */}
                {addresses.map((address) => (
                    <View
                        key={address.id}
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            paddingHorizontal: 16,
                            paddingRight: 8,
                            marginBottom: 16,
                        }}
                    >
                        <View style={{ flexDirection: 'row', flex: 1 }}>
                            <Icons
                                name={address.type === 'home' ? 'home-outline' : address.type === 'work' ? 'briefcase-outline' : 'map-marker-outline'}
                                size={20}
                                color="black"
                                style={{ marginTop: 2 }}
                            />
                            <View style={{ marginLeft: 10, flex: 1 }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Text style={{ fontWeight: '700', fontSize: 15 }}>{address.label}</Text>
                                    {address.distance && (
                                        <Text style={{ marginLeft: 8, fontSize: 13, color: '#757575' }}>• {address.distance}</Text>
                                    )}
                                </View>
                                <Text
                                    numberOfLines={2}
                                    style={{
                                        fontSize: 13,
                                        color: '#757575',
                                        marginTop: 4,
                                    }}
                                >
                                    {address.address}
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity onPress={() => openOptionsModal(address)}>
                            <Icons name="dots-vertical" size={26} color="#757575" />
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            {/* Add Address Modal */}
            <Modal
                visible={addModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setAddModalVisible(false)}
            >
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        justifyContent: 'center',
                        padding: 20,
                    }}
                >
                    <View
                        style={{
                            backgroundColor: '#fff',
                            borderRadius: 8,
                            padding: 20,
                        }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
                            Add New Address
                        </Text>

                        <Text style={{ fontWeight: '600', marginTop: 10 }}>Label</Text>
                        <TextInput
                            value={labelInput}
                            onChangeText={setLabelInput}
                            placeholder="Label (e.g. Home, Work)"
                            style={{
                                borderWidth: 1,
                                borderColor: '#ddd',
                                padding: 8,
                                borderRadius: 5,
                                marginBottom: 10,
                            }}
                        />

                        <Text style={{ fontWeight: '600' }}>Address</Text>
                        <TextInput
                            value={addressInput}
                            onChangeText={setAddressInput}
                            placeholder="Address"
                            multiline
                            numberOfLines={3}
                            style={{
                                borderWidth: 1,
                                borderColor: '#ddd',
                                padding: 8,
                                borderRadius: 5,
                                marginBottom: 10,
                                textAlignVertical: 'top',
                            }}
                        />

                        <Text style={{ fontWeight: '600' }}>Phone</Text>
                        <TextInput
                            value={phoneInput}
                            onChangeText={setPhoneInput}
                            keyboardType="phone-pad"
                            placeholder="Phone Number"
                            style={{
                                borderWidth: 1,
                                borderColor: '#ddd',
                                padding: 8,
                                borderRadius: 5,
                                marginBottom: 10,
                            }}
                        />

                        <Text style={{ fontWeight: '600', marginBottom: 8 }}>Type</Text>
                        {['home', 'work', 'other'].map((type) => (
                            <TouchableOpacity
                                key={type}
                                onPress={() => setTypeInput(type)}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginBottom: 6,
                                }}
                            >
                                <View
                                    style={{
                                        height: 20,
                                        width: 20,
                                        borderRadius: 10,
                                        borderWidth: 2,
                                        borderColor: '#4CAF50',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginRight: 8,
                                    }}
                                >
                                    {typeInput === type && (
                                        <View
                                            style={{
                                                height: 10,
                                                width: 10,
                                                borderRadius: 5,
                                                backgroundColor: '#4CAF50',
                                            }}
                                        />
                                    )}
                                </View>
                                <Text style={{ textTransform: 'capitalize' }}>{type}</Text>
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity
                            onPress={confirmAddAddress}
                            style={{
                                backgroundColor: '#4CAF50',
                                padding: 12,
                                borderRadius: 5,
                                marginTop: 10,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: 'white', fontWeight: 'bold' }}>Add Address</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setAddModalVisible(false)}
                            style={{
                                marginTop: 10,
                                padding: 12,
                                borderRadius: 5,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: '#4CAF50', fontWeight: 'bold' }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Edit Address Modal */}
            <Modal
                visible={editModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setEditModalVisible(false)}
            >
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        justifyContent: 'center',
                        padding: 20,
                    }}
                >
                    <View
                        style={{
                            backgroundColor: '#fff',
                            borderRadius: 8,
                            padding: 20,
                        }}
                    >
                        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
                            Edit Address
                        </Text>

                        <Text style={{ fontWeight: '600', marginTop: 10 }}>Label</Text>
                        <TextInput
                            value={labelInput}
                            onChangeText={setLabelInput}
                            placeholder="Label (e.g. Home, Work)"
                            style={{
                                borderWidth: 1,
                                borderColor: '#ddd',
                                padding: 8,
                                borderRadius: 5,
                                marginBottom: 10,
                            }}
                        />

                        <Text style={{ fontWeight: '600' }}>Address</Text>
                        <TextInput
                            value={addressInput}
                            onChangeText={setAddressInput}
                            placeholder="Address"
                            multiline
                            numberOfLines={3}
                            style={{
                                borderWidth: 1,
                                borderColor: '#ddd',
                                padding: 8,
                                borderRadius: 5,
                                marginBottom: 10,
                                textAlignVertical: 'top',
                            }}
                        />

                        <Text style={{ fontWeight: '600' }}>Phone</Text>
                        <TextInput
                            value={phoneInput}
                            onChangeText={setPhoneInput}
                            keyboardType="phone-pad"
                            placeholder="Phone Number"
                            style={{
                                borderWidth: 1,
                                borderColor: '#ddd',
                                padding: 8,
                                borderRadius: 5,
                                marginBottom: 10,
                            }}
                        />

                        <Text style={{ fontWeight: '600', marginBottom: 8 }}>Type</Text>
                        {['home', 'work', 'other'].map((type) => (
                            <TouchableOpacity
                                key={type}
                                onPress={() => setTypeInput(type)}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginBottom: 6,
                                }}
                            >
                                <View
                                    style={{
                                        height: 20,
                                        width: 20,
                                        borderRadius: 10,
                                        borderWidth: 2,
                                        borderColor: '#4CAF50',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginRight: 8,
                                    }}
                                >
                                    {typeInput === type && (
                                        <View
                                            style={{
                                                height: 10,
                                                width: 10,
                                                borderRadius: 5,
                                                backgroundColor: '#4CAF50',
                                            }}
                                        />
                                    )}
                                </View>
                                <Text style={{ textTransform: 'capitalize' }}>{type}</Text>
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity
                            onPress={confirmEditAddress}
                            style={{
                                backgroundColor: '#4CAF50',
                                padding: 12,
                                borderRadius: 5,
                                marginTop: 10,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: 'white', fontWeight: 'bold' }}>Save Changes</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setEditModalVisible(false)}
                            style={{
                                marginTop: 10,
                                padding: 12,
                                borderRadius: 5,
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: '#4CAF50', fontWeight: 'bold' }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Options Modal */}
            <Modal
                visible={optionsModalVisible}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setOptionsModalVisible(false)}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => setOptionsModalVisible(false)}
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        justifyContent: 'center',
                        padding: 40,
                    }}
                >
                    <View
                        style={{
                            backgroundColor: '#fff',
                            borderRadius: 8,
                            paddingVertical: 20,
                            paddingHorizontal: 10,
                        }}
                    >
                        <TouchableOpacity
                            onPress={() => {
                                setOptionsModalVisible(false);
                                openEditModal(selectedAddress);
                            }}
                            style={{ paddingVertical: 12, paddingHorizontal: 20 }}
                        >
                            <Text style={{ fontSize: 16 }}>Edit</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={shareAddress}
                            style={{ paddingVertical: 12, paddingHorizontal: 20 }}
                        >
                            <Text style={{ fontSize: 16 }}>Share</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={deleteAddress}
                            style={{ paddingVertical: 12, paddingHorizontal: 20 }}
                        >
                            <Text style={{ fontSize: 16, color: 'red' }}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};
