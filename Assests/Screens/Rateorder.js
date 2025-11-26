import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { IconButton, MD2Colors, Card, Divider } from 'react-native-paper';
import { Rating } from 'react-native-ratings';

export default function Clearcart({ navigation }) {
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [ratings, setRatings] = useState({});
    const faqData = [
        {
            question: 'Rate your delivery partner',
            answer:
                'Delivered by Mohana Rao',
        },
    ];
    return (
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey50 }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <View style={{ flexDirection: 'row' }}>
                    <IconButton icon="close" size={32} iconColor={MD2Colors.grey800} style={{ marginTop: 65 }} />
                    <Text style={{ fontSize: 19, color: MD2Colors.grey800, fontWeight: 'bold', marginTop: 55, alignSelf: 'center', marginLeft: 90 }}>Rate Delivery</Text>
                </View>
            </TouchableOpacity>
            <View style={{ backgroundColor: 'white', marginTop: 10 }}>
                <Card style={{ backgroundColor: MD2Colors.white, marginHorizontal: 15, marginTop: 15 }}>
                    <View style={{ padding: 20 }}>
                        {faqData.map((item, index) => (
                            <View key={index} style={{ marginBottom: 10 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Text style={{ fontWeight: '500', fontSize: 15, flex: 1, paddingRight: 10 }}>{item.question}</Text>
                                    <IconButton
                                        icon={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
                                        iconColor={MD2Colors.grey500}
                                        onPress={() => setExpandedIndex(expandedIndex === index ? null : index)}
                                    />
                                </View>
                                {expandedIndex === index && (
                                    <View style={{ justifyContent: 'space-between',flexDirection:'row'}}>
                                        <Text style={{ marginTop: 5, color: 'grey' }}>{item.answer}</Text>
                                        <View style={{ marginTop: 10, alignItems: 'flex-start', marginVertical: 10, gap: 10 }}>
                                            <Rating
                                                type="star"
                                                ratingCount={5}
                                                imageSize={24}
                                                startingValue={ratings[index] || 0}
                                                onFinishRating={(rating) =>
                                                    setRatings((prev) => ({ ...prev, [index]: rating }))
                                                }
                                                starContainerStyle={{ marginHorizontal: 5}}
                                            />

                                        </View>
                                    </View>
                                )}
                                <Divider style={{ marginVertical: 10 }} />
                            </View>
                        ))}
                    </View>
                </Card>
            </View>
            <TouchableOpacity style={{backgroundColor:MD2Colors.orange700,alignItems:'center',padding:15,borderRadius:15,margin:15,marginVertical:400,top:50}} onPress={()=>navigation.goBack()}>
                <Text style={{fontSize:18,fontWeight:'bold',textAlign:'center',color:'white'}}>Submit</Text>
            </TouchableOpacity>
        </View>
    );
};