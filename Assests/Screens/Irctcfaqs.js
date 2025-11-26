import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Irctcfaqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'Will my order be delivered according to the promised time?',
          answer:
            'We are dedicated to ensuring the timely delivery of your order within the committed timeframe. Once your order is placed, you can track its progress in the Swiggy App track screen',
        },
        {
            question: 'What will happen if the train is delayed?',
            answer:
               'We will be checking the status of the train on a timely basis and in case the train is delayed, we will reschedule the order based on the trains arrival time. Please reach out to the customer support team if you have any issues with your order.',
        },
        {
            question: 'I am unable to find any restaurants in the railway station where I want to place an order.',
            answer:
              'This service is currently in limited stations only (Bengaluru, Bhubaneshwar, Visakhapatnam, and Vijayawada). We will be increasing serviceability in the near future. Also, the service is available only between 08:00 am and 10:00 pm.',
          },
          {
            question: 'My train is scheduled for next week, when can I place my order?',
            answer:
              'You can place the order between 24 hours to 90 minutes before the train arrival time.',
          },
          {
            question: 'How is the confirmation of the booking done?',
            answer:
              'Once an order is placed successfully, you will have the option to view the order details and also track the order in the app.',
          },
          {
            question: 'Can I cancel my order?',
            answer:
              'You can cancel the order from the track screen in your Swiggy app. If you cancel the order 2 hours before the train arrival time then 100% of the order value will be refunded. In case the order is not canceled before 2 hours of train arrival time, 100% of the order value will be charged as a cancellation fee.',
          },
          {
            question: 'What is the minimum order value for IRCTC orders?',
            answer:
              'There is no minimum order value requirement to place an IRCTC order via Swiggy. In case your order amount is lower than Rs. 149 the delivery charge will be applicable, if you are a Swiggy One member.',
          },
          {
            question: 'What are the payment options available?',
            answer:
              'We accept all online payment methods.',
          },
          {
            question: 'Whom do I contact, if the meal is not delivered?',
            answer:
              'You can always reach out to the customer support team if you have any issues with your order.',
          },
          {
            question: 'What will happen if my train is canceled?',
            answer:
              'If a train is canceled for any reason, we will cancel the order and process the refund to the same mode of payment that you used while placing the order.',
          },
          {
            question: 'I have a different phone number than what I have in the Swiggy Application',
            answer:
              'You can edit your phone number at the checkout page before you confirm the order and we will connect with you on the same number. You can also update your phone number on the track screen after the order is placed',
          },
          {
            question: 'Whom do I contact to receive my order on my seat/coach?',
            answer:
              'You will be able to contact our delivery partner through the app. In case you are unable to connect with the delivery partner, please reach out to our customer support team and they will assist you accordingly',
          },
          {
            question: 'I am not on my assigned seat/coach. How will the order be delivered to me?',
            answer:
              'You can edit your seat/coach details while placing the order. You will also have the option to change the seat/coach detail on the track screen after placing the order. Rest assured, our delivery partner will call you on the number that you have provided and will reach the seat/coach that was reflected in your track screen to deliver the order. For any further assistance please reach out to our customer support team.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>IRCTC FAQS</Text>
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