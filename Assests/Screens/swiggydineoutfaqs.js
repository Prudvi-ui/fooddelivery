import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggydineoutfaqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What is Swiggy Dineout?',
          answer:
            'Swiggy Dineout helps its users discover the best restaurants with exclusive offers near them. All users can avail special restaurant discounts of up to 40% and additional card benefits when paying their restaurant bills via Swiggy Dineout.',
        },
        {
            question: 'How do I claim a walk-in offer?',
            answer:
               'To avail a Swiggy Dineout offer, you would need to pay your dining bill at the restaurant using the Swiggy app. This can be done by searching for that restaurant on the app and tapping the "PAY BILL TO GET OFFER" button. Please note that the relevant offer, depending on the day and time of your visit, will be auto-applied at the time of checkout',
        },
        {
            question: 'What is a pre-book offer?',
            answer:
              'A pre-book offer is a reservation that allows you to book a table in advance while also enjoying a guaranteed discount. When purchasing a pre-book offer, you simply need to specify your preferred date, time, and the number of guests according to your preferences.',
          },
          {
            question: 'Who can avail a pre-book offer?',
            answer:
              'Pre-book offers can be availed exclusively by Swiggy One members.',
          },
          {
            question: 'What benefits do I get from the Swiggy One membership on Dineout?',
            answer:
              'You can now enjoy exclusive unlimited access to pre-book offers on 7500+ restaurants as a Swiggy One member. Pre-book offers are limited inventory & time based offers that are usually higher than the walk-in offer at a restaurant. You need to pre-book it by paying a nominal booking fee per cover. You can redeem these offers by paying your restaurant bill on Swiggy Dineout during your dining time.',
          },
          {
            question: 'As a non-One user, how can I avail a One exclusive pre-book offer?',
            answer:
              'You can become a One member to avail One exclusive pre-book offers, in addition to all other Swiggy One benefits. If you are not a member and want to purchase a pre-book offer, One membership will be added automatically when you initiate your pre-book offer purchase. You can review all the details before making the payment. However, you will not be able to remove the auto-added One membership if you wish to proceed with the pre-book offer purchase.',
          },
          {
            question: 'How can I purchase a One exclusive pre-book offer?',
            answer:
              'You can buy a pre-book offer in advance on Swiggy Dineout by following the below steps:\n'+
              '1. Open Swiggy Dineout and choose your favourite restaurant.\n'+
              '2. Select the number of guests, date, and time of your visit as per your preferences.\n'+
              '3. Pick your preferred pre-book offer available on the selected date/time.\n'+
              '4. If you dont have One membership, it will get auto-added to your cart. Just make sure you are on the latest app version.',
          },
          {
            question: 'Where can I check my pre-book offer status?',
            answer:
              'You will receive an offer confirmation on the Swiggy App and on your registered contact details through a message/email after successful purchase. The offer status and details will also be available to you on the Dineout page on the Swiggy app.',
          },
          {
            question: 'Do I have to separately book a table at the restaurant in addition to buying a pre-book offer?',
            answer:
              'No need for a separate table reservation! When you purchase a pre-book offer, it automatically includes the reservation of a table at the restaurant, making the process seamless.',
          },
          {
            question: 'Until when will my pre-book offer booking be held?',
            answer:
              'As a hospitality gesture, the restaurant will hold your booking for 15 minutes from your offer timings. However, this is subject to availability at the restaurant premises. We urge you to arrive on time at your restaurant to avail your offer.',
          },
          {
            question: 'What are the T&Cs for my pre-book offer?',
            answer:
              'Once you select your preferred pre-book offer at your favourite restaurant, you can review all offer related T&Cs before making the payment. If you have already purchased an offer, you can view the T&Cs by going to the Dineout page on the Swiggy app.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>DINEOUT FAQS</Text>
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