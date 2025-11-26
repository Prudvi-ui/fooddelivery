import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, ImageBackground, TextInput } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
export default function Booktable({ navigation }) {
    const [guests, setGuests] = useState(2);
    const [expandedMeal, setExpandedMeal] = useState('lunch');
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [selectedDateIndex, setSelectedDateIndex] = useState(0); 
    const dates = ['24 May', '25 May', '26 May', '27 May', '28 May'];
    const meals = [
        {
            type: 'lunch',
            icon: 'wb-sunny',
            time: '04:45 PM to 05:00 PM',
            slots: ['04:45 PM']
        },
        {
            type: 'dinner',
            icon: 'nights-stay',
            time: '05:00 PM to 10:30 PM',
            slots: ['07:30 PM', '08:30 PM']
        }
    ];

    const handleSlotSelect = (slot) => {
        setSelectedSlot(slot);
    };

    const isProceedEnabled = selectedSlot !== null;
    return (
        <View style={{ flex: 1, backgroundColor: '#F9F9FB', padding: 16 }}>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 35,marginRight:10,right:12}}>
                <IconButton icon={'arrow-left'} iconColor='black' size={22} onPress={() => navigation.goBack()} />
                <View>
                    <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 4 }}>Book table</Text>
                    <Text style={{ fontSize: 14, color: '#888', marginBottom: 16 }}>Midway - Elegant Hotel</Text>
                </View>
            </View>
            <View style={{ backgroundColor: 'white', borderRadius: 10 }}>
                <Text style={{ fontSize: 16, fontWeight: '500', marginBottom: 8, left: 10, top: 10 }}>Number of guest(s)</Text>
                <View style={{ flexDirection: 'row', borderRadius: 16, padding: 12, marginBottom: 20 }}>
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                        <TouchableOpacity
                            key={num}
                            onPress={() => setGuests(num)}
                            style={{
                                paddingVertical: 8,
                                paddingHorizontal: 16,
                                borderRadius: 12,
                                marginRight: 20,
                                backgroundColor: guests === num ? '#FFF5F0' : '#fff',
                                borderWidth: guests === num ? 1.5 : 1,
                                borderColor: guests === num ? '#FF6B00' : '#ccc'
                            }}
                        >
                            <Text style={{ fontWeight: '500', color: '#000' }}>{num}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
            <View style={{ backgroundColor: 'white', borderRadius: 10,marginTop:20}}>
                <Text style={{ fontSize: 16, fontWeight: '500', marginBottom:20,left:10,top:10}}>When are you visiting?</Text>
                 <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                    {dates.map((date, index) => {
                        const isSelected = index === selectedDateIndex;
                        return(
                        <TouchableOpacity
                        onPress={()=> setSelectedDateIndex(index)}
                            key={index}
                            style={{
                                backgroundColor: isSelected ? '#FFF5F0' : '#fff',
                                borderColor: isSelected ? '#FF6B00' : '#ccc',
                                borderWidth: 1,
                                borderRadius: 12,
                                padding: 12,
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: 10
                            }}
                        >
                            <Text style={{ fontSize: 12, color: index === 0 ? '#FF6B00' : '#000', fontWeight: 'bold' }}>
                                {index === 0 ? 'Today' : date.split(' ')[0]}
                            </Text>
                            <Text style={{ fontSize: 14, fontWeight: 'bold' }}>{date}</Text>
                            <View
                                style={{
                                    backgroundColor: '#14A800',
                                    paddingHorizontal: 8,
                                    paddingVertical: 2,
                                    borderRadius: 10,
                                    marginTop: 4
                                }}
                            >
                                <Text style={{ fontSize: 12, color: '#fff' }}>20% off</Text>
                            </View>
                        </TouchableOpacity>
                      );
                    })}
                </ScrollView>
            <Text style={{ fontSize: 15, marginBottom: 8 }}>Select the time of day to see the offers</Text>
            <View style={{borderWidth:1,borderRadius:15,borderColor:MD2Colors.grey300}}>
            {meals.map((meal) => (
                <View key={meal.type} style={{ backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12 }}>
                    <TouchableOpacity
                        onPress={() => setExpandedMeal(expandedMeal === meal.type ? null : meal.type)}
                        style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icons name={'bowl-mix-outline'} size={24} color="#555" />
                            <View style={{ marginLeft: 10 }}>
                                <Text style={{ fontWeight: 'bold', fontSize: 15 }}>{meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}</Text>
                                <Text style={{ color: '#666', fontSize: 13 }}>{meal.time}</Text>
                            </View>
                        </View>
                        <Icons name={expandedMeal === meal.type ? 'chevron-up' : 'chevron-down'} size={22} color="#666" />
                    </TouchableOpacity>

                    {expandedMeal === meal.type && (
                        <View style={{ marginTop: 16}}>
                            {meal.slots.map((slot) => (
                                <TouchableOpacity
                                key={slot}
                                onPress={() => handleSlotSelect(slot)}
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: 12,
                                    borderRadius: 12,
                                    borderWidth: 1,
                                    borderColor: selectedSlot === slot ? '#14A800' : '#ddd',
                                    marginBottom: 8
                                }}
                                >
                                    <Text style={{ fontSize: 16, fontWeight: '500', color: '#000' }}>{slot}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{
                                            width: 18,
                                            height: 18,
                                            borderRadius: 9,
                                            borderWidth: 2,
                                            borderColor: selectedSlot === slot ? '#14A800' : '#aaa',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginRight: 8
                                        }}>
                                            {selectedSlot === slot && (
                                                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#14A800' }} />
                                            )}
                                        </View>
                                        <Text style={{ fontSize: 13, color: '#14A800', fontWeight: '500' }}>20% off</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>
            ))}
            </View>
            </View>
            <View style={{backgroundColor:'white',marginTop:80}}>
            <TouchableOpacity
                disabled={!isProceedEnabled}
                style={{
                    backgroundColor: isProceedEnabled ? '#14A800' : '#ccc',
                    padding: 16,
                    borderRadius: 16,
                    alignItems: 'center',
                    marginTop: 16,marginTop:50
                }}
                >
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Proceed</Text>
            </TouchableOpacity>
            </View>
        </View>
    );
};
