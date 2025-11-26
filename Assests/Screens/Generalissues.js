import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Generalissues({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What is Swiggy Customer Care Number?',
          answer:
            'We value our customers time and hence moved away from a single customer care number to a comprehensive chat-based support system for quick and easy resolution. You no longer have to go through the maze of an IVRS call support. Just search for your issue in the help section on this page and initiate a chat with us. A customer care executive will be assigned to you shortly',
        },
        {
            question: 'I am unable to find the restaurant Im looking for?',
            answer:
               'The restaurant might either be closed at the moment or temporarily not serviceable due to the low rider availability near the restaurant. Please try again after some time or consider ordering from a different restauraunt.',
        },
        {
            question: 'I see surge fees on app',
            answer:
              'Non-Swiggy one customer: Surge fee is generally enabled temporarily due to higher than expected demand to help us to fairly compensate the delivery executive. Explore our Swiggy one feature which eliminates surge fee along with other benefits. If you have any questions please feel free to drop a note at support@swiggy.in',
          },
          {
            question: 'I am unable to place a cash on delivery order',
            answer:
              'COD option may not be available due to below reasons:\n'+
              '1. High value order\n'+
              '2. If order is placed from a desktop application\n'+
              '3. Any recent history of cancelling a COD order\n'+
              '4. New or inactive accounts\n'+
              'To enable COD in the future, consider placing a few prepaid orders. Meanwhile, you can choose from our',
          },
          {
            question: 'I didnot receive my OTP on SMS',
            answer:
              'If you are not receving the OTP, its usually due to a network issue. Please check your mobile network settings and try generating a new OTP. If the problem persists, you might want to restart your device or reach out to us at support@swiggy.i for assistance.',
          },
          {
            question: 'I have a coupon related query for non food issues',
            answer:
              '',
          },
          {
            question: 'My payment was deducted but the order was not processed',
            answer:
              'If your payment has been deducted, it will be refunded to the source account\n'+
              '1. UPI (2 hours)\n'+
              '2. Credit Card (4-7 days)\n'+
              '3. Debit Card (4-7 days)\n'+
              '4. Net Banking (4-7 days)\n'+
              'In case you have not received the refund within the above timelines please reach out to us at support@swiggy.in',
          },
          {
            question: 'I have a restaurtant specific coupon related query',
            answer:
              '',
          },
          {
            question: 'I want to unsubscribe from Swiggy communications',
            answer:
              'Please drop us an email mentioning the channels you would like to be unsubscribed from. We will take an action and confirm within 24-48 hours',
          },
          {
            question: 'Why was I charged a cancellation fee?',
            answer:
              'A cancellation fee applies if you request to cancel your order after placing it. For more details about your specific order, go to the Profile section in the app, select the relevant order, then click on Help, and choose I have a payment and billing-related query. Our support team will be happy to assist you further.',
          },
          {
            question: 'I have a query/issue regarding the bill amount',
            answer:
              'Kindly send us an email at support@swiggy.in with the following information:\n'+
              'Attach a screenshot of the bill, indicating the issue\n'+
              'Include the Order ID (if applicable)\n'+
              'Specify the item price and any extra charges\n'+
              '- Provide a description of the problem youre encountering',
          },
          {
            question: 'I want an invoice for my order',
            answer:
              'To receive the order invoice via email, follow these steps:\n'+
              'Navigate to ""My Account"" and then select the order for which you need an invoice\n'+
              'Click on ""HELP"""" and choose ""I have payment and bill related queries for this order"" and then select ""I want an invoice for this order"" to initiate the request\n'+
              'You will receive the invoice within 24 hours on your registered email address',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>GENERAL</Text>
            <View style={{backgroundColor: 'white',marginTop:10}}>
                <Card style={{ backgroundColor: MD2Colors.white, marginHorizontal: 15,marginTop:15}}>
                    <View style={{ padding: 20 }}>
                        {faqData.map((item, index) => (
                          <View key={index} style={{ marginBottom: 10 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Text style={{ fontWeight: '500', fontSize: 15, flex: 1, paddingRight: 10 }}>{item.question}</Text>
                              {!item.answer ? (
                                <IconButton
                                 icon="chevron-right"
                                 iconColor={MD2Colors.grey500}
                                 onPress={() =>
                                  navigation.navigate('Othergeneralissues', {
                                  question: item.question,
                                   })
                                  }
                                />
                                ) : (
                               <IconButton
                                icon={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
                                iconColor={MD2Colors.grey500}
                                onPress={() =>
                                setExpandedIndex(expandedIndex === index ? null : index)
                                }
                               />
                        )}
                    </View>
                  {/* Show answer if exists and expanded */}
                    {item.answer && expandedIndex === index && (
                        <Text style={{ marginTop: 5, color: 'grey', lineHeight: 20 }}>{item.answer}</Text>
                    )}
                    <Divider style={{ marginVertical: 10}} />
                    </View>
                    ))}
                </View>
                </Card>
            </View>
        </ScrollView>
    </View>
   );
};