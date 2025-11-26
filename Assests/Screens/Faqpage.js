import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { IconButton, MD2Colors, Card, Divider } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Faqpage({navigation}) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqData = [
    {
      question: 'Is there a limit on the number of devices I can use Swiggy One on?',
      answer:
        'Yes. Swiggy One membership can be used only on 2 devices at a time from 8th Feb onwards. Swiggy One memberships are priced for individual and personal usage. Having a 2-device limit helps us curb disproportionate usage of benefits and ensures the sustainability of the pricing we offer to all our consumers.',
    },
    {
      question: 'Is there a minimum bill value to avail Swiggy One Pre-Book offers on Dineout?',
      answer:
        'No, there is no minimum bill value required to avail Swiggy One Pre-Book offers on Dineout pre-book restaurants.',
    },
    {
      question: 'What all charges will be covered under free delivery?',
      answer:
        'Free delivery covers all delivery charges such as delivery fee, late night surcharge & surge fee, which may apply when there is high demand, bad weather, or on special occasions.',
    },
    {
      question: 'Is there a limit on free deliveries or extra discounts?',
      answer:
        'With Swiggy One, you enjoy unlimited free deliveries on food orders and Instamart orders. Additionally, you can avail pre-book deals at select Dineout restaurants. Plus, you receive extra discounts on food delivery and Genie, on top of other regular offers.',
    },
    {
        question:'Can I club Swiggy One extra discount with other offers? Is there an upper limit?',
        answer:
          'As a Swiggy One member, you have exclusive access to member only extra discounts of up to 30% on select food delivery restaurants.',
    },
    {
        question:'Is Swiggy One available in all cities?',
        answer:
          'Curently Swiggy One is available in select cities only.',
    },
    {
        question:'Is there minimum order value to avail extra discounts?',
        answer:
           'Extra discounts with Swiggy One are auto-appiled when you meet the minimum order value criteria of the restaurant. The minimum order value of each restaurant may vary from one restaurant to another. Please note that extra discounts are flat discounts with no upper limit which are exclusively available only for One members. ',
    },
    {
        question:'Can I cancel, pause or transfer my membership?',
        answer:
           'Currently, there is no means of cancelling/pausing/transfering your Swiggy One membership. We are working on this and will ensure we are able to serve you better in the near future.',
    },
    {
        question:'On which platforms can I use my Swiggy One benefits?',
        answer:
           'Swiggy One benefits can be availed when ordering through Android, iOS and mobile web but not on desktop.',
    },
    {
        question:'Is Instamart available in all locations?',
        answer:
            'Instamart is available in select location, we are rolling it out to more location soon. You enjoy free delivery above above INR 199 in all active Instamart locations.',
    },
    
  ];
  return (
    <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
     <TouchableOpacity onPress={()=>navigation.goBack()}>
      <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10,gap:15}}>
        <Icons name="arrow-left" size={30} color={MD2Colors.grey600} style={{marginVertical:40}} />
        <Text style={{ fontSize: 18, fontWeight: '500',marginVertical:40}}>Help & Support</Text>
      </View>
      </TouchableOpacity>
      <Text style={{ fontWeight: '500', fontSize: 18, marginHorizontal: 20, marginVertical: 20 }}>SWIGGY ONE FAQ</Text>
      <ScrollView style={{ flex: 1 }}>
        <Card style={{ backgroundColor: MD2Colors.white, marginHorizontal: 15, marginBottom: 20 }}>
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
                  <Text style={{ marginTop: 5, color: 'grey' }}>{item.answer}</Text>
                )}
                <Divider style={{ marginVertical: 10 }} />
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}
