import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  Share,
} from 'react-native';
import { IconButton, MD2Colors } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Addresses({ navigation }) {
  const [addresses, setAddresses] = useState([
    {
      id: '1',
      label: 'Home',
      address:
        'U, U, Sadaram Complex, Bowdra Ring Rd, Railway Colony, Marripalem, Visakhapatnam, Andhra Pradesh 530009, India',
      phone: '9390836949',
      type: 'home',
    },
  ]);

  // Existing edit modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [editedLabel, setEditedLabel] = useState('');
  const [editedAddress, setEditedAddress] = useState('');
  const [editedPhone, setEditedPhone] = useState('');
  const [selectedType, setSelectedType] = useState('home');

  // New add modal states
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newType, setNewType] = useState('home');

  // Open Edit modal and populate fields
  const openEditModal = (address) => {
    setSelectedAddressId(address.id);
    setEditedLabel(address.label);
    setEditedAddress(address.address);
    setEditedPhone(address.phone);
    setSelectedType(address.type);
    setModalVisible(true);
  };

  // Confirm edit
  const confirmLocation = () => {
    setAddresses((prev) =>
      prev.map((addr) =>
        addr.id === selectedAddressId
          ? {
              ...addr,
              label: editedLabel,
              address: editedAddress,
              phone: editedPhone,
              type: selectedType,
            }
          : addr
      )
    );
    setModalVisible(false);
  };

  // Confirm add new address
  const confirmAddNewAddress = () => {
    if (!newLabel.trim() || !newAddress.trim() || !newPhone.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newId = (Math.max(0, ...addresses.map((a) => parseInt(a.id))) + 1).toString();

    setAddresses((prev) => [
      ...prev,
      {
        id: newId,
        label: newLabel,
        address: newAddress,
        phone: newPhone,
        type: newType,
      },
    ]);
    // Reset form
    setNewLabel('');
    setNewAddress('');
    setNewPhone('');
    setNewType('home');
    setAddModalVisible(false);
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setAddresses((prev) => prev.filter((a) => a.id !== id)),
        },
      ]
    );
  };

  const handleShare = async (address) => {
    try {
      await Share.share({
        message: `${address.label}\n${address.address}\nPhone number: ${address.phone}`,
      });
    } catch (error) {
      console.error('Sharing failed:', error.message);
    }
  };

  return (
    <>
      <ScrollView style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View
            style={{
              backgroundColor: MD2Colors.white,
              flexDirection: 'row',
              height: 90,
              right: 10,
            }}
          >
            <IconButton
              icon="arrow-left"
              size={30}
              iconColor={MD2Colors.grey600}
              style={{ marginTop: 35 }}
            />
            <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 43 }}>
              ADDRESSES
            </Text>
          </View>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 14,
            color: '#888888',
            marginBottom: 16,
            marginTop: 16,
            marginHorizontal: 10,
          }}
        >
          SAVED ADDRESSES
        </Text>

        {addresses.map((address) => (
          <View
            key={address.id}
            style={{
              backgroundColor: '#fff',
              padding: 16,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: '#ddd',
              marginHorizontal: 10,
              marginBottom: 24,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icons name="home-outline" size={26} color="black" />
              <Text style={{ fontSize: 16, marginLeft: 10, marginBottom: 4 }}>
                {address.label}
              </Text>
            </View>

            <Text
              style={{
                fontSize: 14,
                color: '#444',
                marginVertical: 8,
                marginLeft: 36,
              }}
            >
              {address.address}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: '#444',
                marginBottom: 12,
                marginLeft: 36,
              }}
            >
              Phone number: {address.phone}
            </Text>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                marginLeft: 36,
              }}
            >
              <TouchableOpacity
                style={{ marginRight: 16 }}
                onPress={() => openEditModal(address)}
              >
                <Text style={{ color: '#FF5A00', fontWeight: 'bold' }}>
                  EDIT
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{ marginRight: 16 }}
                onPress={() => handleDelete(address.id)}
              >
                <Text style={{ color: '#FF5A00', fontWeight: 'bold' }}>
                  DELETE
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleShare(address)}>
                <Text style={{ color: '#FF5A00', fontWeight: 'bold' }}>
                  SHARE
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Change from navigation to open modal */}
        <TouchableOpacity
          onPress={() => setAddModalVisible(true)} // open Add modal now
          style={{
            borderWidth: 2,
            borderColor: '#4CAF50',
            borderRadius: 4,
            paddingVertical: 12,
            alignItems: 'center',
            margin: 10,
          }}
        >
          <Text style={{ color: '#4CAF50', fontWeight: 'bold', fontSize: 16 }}>
            ADD NEW ADDRESS
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Edit Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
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
            <Text
              style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}
            >
              Edit Address
            </Text>

            <Text style={{ fontWeight: '600', marginTop: 10 }}>Label</Text>
            <TextInput
              value={editedLabel}
              onChangeText={setEditedLabel}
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
              value={editedAddress}
              onChangeText={setEditedAddress}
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
              value={editedPhone}
              onChangeText={setEditedPhone}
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
                onPress={() => setSelectedType(type)}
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
                    borderColor: '#FFA500',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 8,
                  }}
                >
                  {selectedType === type && (
                    <View
                      style={{
                        height: 10,
                        width: 10,
                        borderRadius: 5,
                        backgroundColor: '#FFA500',
                      }}
                    />
                  )}
                </View>
                <Text style={{ textTransform: 'capitalize' }}>{type}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              onPress={confirmLocation}
              style={{
                backgroundColor: '#FFA500',
                padding: 12,
                borderRadius: 5,
                marginTop: 10,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>
                Confirm Location
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={{
                marginTop: 10,
                padding: 12,
                borderRadius: 5,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#FFA500', fontWeight: 'bold' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Add New Address Modal */}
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
            <Text
              style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}
            >
              Add New Address
            </Text>

            <Text style={{ fontWeight: '600', marginTop: 10 }}>Label</Text>
            <TextInput
              value={newLabel}
              onChangeText={setNewLabel}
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
              value={newAddress}
              onChangeText={setNewAddress}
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
              value={newPhone}
              onChangeText={setNewPhone}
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
                onPress={() => setNewType(type)}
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
                  {newType === type && (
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
              onPress={confirmAddNewAddress}
              style={{
                backgroundColor: '#4CAF50',
                padding: 12,
                borderRadius: 5,
                marginTop: 10,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>
                Add Address
              </Text>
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
    </>
  );
}
