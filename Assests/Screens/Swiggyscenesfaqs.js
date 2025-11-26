import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggyscenesfaqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'How do I apply available coupons while booking a ticket on Swiggy Scenes?',
          answer:
            'We apologise for this inconvenience. Please connect with us so we can help you with a resolution.',
        },
        {
            question: 'How can I redeem my ticket?',
            answer:
               'Open Swiggy Dineout or Swiggy Scenes. Click on View Details in the booking card on Homepage or "My Bookings > View All to see all your upcoming bookings. Click on View Details to see the QR Code and Booking ID. Show the QR Code at the Venue to redeem your ticket.'
        },
        {
            question: 'I purchased the ticket but I was denied entry to the event/venue.',
            answer:
              'We apologise for this inconvenience. You can connect with our Swiggy customer support to help you find a resolution.',
          },
          {
            question: 'I purchased the tickets. Do I need to pay for food or beverages at the event?',
            answer:
              'Any ticket that you purchase may have certain terms and conditions. Please read them carefully before buying the ticket. That said, it may or may not include any food & beverages. The inclusion or exclusion is solely at the venue discretion.',
          },
          {
            question: 'How do I cancel, modify or transfer my ticket?',
            answer:
              'Event tickets once purchased cannot be cancelled, modified, or transferred, even if the event ticket was not redeemed.',
          },
          {
            question: 'Can I pay my restaurant bill via Swiggy Dineout to avail offers during or after an Event?',
            answer:
              'Yes, you can pay your restaurant bill via Swiggy Dineout to get available offers on that day. Checkout the restaurant details page to see all the offers that are applicable.',
          },
          {
            question: 'Are the restaurant discounts for bill payment also applicable in event ticket purchase transaction?',
            answer:
              'No, the restaurant discounts are specific to dining out and paying your restaurant bill via Swiggy Dineout.\n'+
              'Event ticket may or may not have its own separate offers. While selecting a ticket or on reviewing Cart, you will be able to see if there are any offers available for ticket purchase or additional coupons & payment offers on the Cart page before making payment.\n'+
              'I reached late for the Event that I had booked.',
          },
          {
            question: 'Venue is now declining entry. Can I get a refund?',
            answer:
              'Sorry to hear that, however its solely at venue discretion to allow or decline if you have reached late to the event. Unfortunately, we wont be able to provide refund in this case. ',
          },        
    ];
   return(
    <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
            <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:43}}>Help & Support</Text>
            </View>
        </TouchableOpacity>
        <ScrollView contentContainerStyle={{paddingBottom:90}}>
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>SCENES FAQS</Text>
            <View style={{backgroundColor: 'white',marginTop:10}}>
                <Card style={{ backgroundColor: MD2Colors.white, marginHorizontal: 15,marginTop:15}}>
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
            </View>
        </ScrollView>
    </View>
   );
};