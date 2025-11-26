import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Faqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What is Swiggy Customer Care Number?',
          answer:
            'We value our customers time and hence moved away from a single customer care number to a comprehensive chat-based support system for quick and easy resolution. You no longer have to go through the maze of an IVRS call support. Just search for your issue in the help section on this page and initiate a chat with us. A customer care executive will be assigned to you shortly.',
        },
        {
            question: 'I entered the wrong CVV, why did my transaction still go through?',
            answer:
               'The logic of validations of CVV resides with either payment gateways or banks. It is absolutely the choice of banks to have CVV as a mandatory input field or not. As per RBI guidelines, 2-Factor-Authentication is not mandatory for less than Rs 2000 rupees transaction. It is not in control of Swiggy. As an organization, we dont store any card information.',
        },
        {
            question: 'Can I edit my order?',
            answer:
              'In order to edit your order, please click on "Help" and then "I wantto modify items in my order". We will connect you to a support agent who will assist you with the same. Please note that your order can be edited only if the restaurant is yet to confirm your order. Post that, we may not be able to modify your order if food preparation has started.',
          },
          {
            question: 'I want to cancel my order',
            answer:
              'In order to cancel your order, please click on "Help" and then "I want to cancel my order". Please note that we may charge you a cancellation fee as it helps us to minimise food wastage and also compensate our restaurant partners for cancelled orders.',
          },
          {
            question: 'Will Swiggy be accountable for quality/quantity?',
            answer:
              'Quantity and quality of the food is the restaurants responsibility. However in case of issues with the quality or quantity, kindly submit your feedback and we will pass it on to the restaurant.',
          },
          {
            question: 'Is there a minimum order value?',
            answer:
              'We have no minimum order value and you can order for any amount',
          },
          {
            question: 'Do you charge for delivery?',
            answer:
              'Delivery fee varies from city to city and is applicable if order value is below a certain amount. Additionally, certain restaurants might have fixed delivery fees. Delivery fee (if any) is specified on the  Review Order  page.',
          },
          {
            question: 'How long do you take to deliver?',
            answer:
              'Standard delivery times vary by the location selected and prevailing conditions. Once you select your location, an estimated delivery time is mentioned for each restaurant.',
          },
          {
            question: 'What are your delivery hours?',
            answer:
              'Our delivery hours vary for different locations and depends on availability of supply from restaurant partners.',
          },
          {
            question: 'Can I order from any location?',
            answer:
              'We will deliver from any restaurant listed on the search results for your location. We recommend enabling your GPS location finder and letting the app auto-detect your location',
          },
          {
            question: 'Is single order from many restaurants possible?',
            answer:
              'We currently do not support this functionality. However, you can place orders for individual items from different restaurants.',
          },
          {
            question: 'Do you support bulk orders?',
            answer:
              'In order to provide all customers with a great selection and to ensure on time delivery of your meal, we reserve the right to limit the quantities depending on supply',
          },
          {
            question: 'Can I order in advance?',
            answer:'Yes, you can order up to 2 days in advance on our platform. Click onthe "NOW" button on the top left corner of the app to select your desired delivery time slot and place an order. This feature is currently available only on Android phones and in select cities.',
          },
          {
            question: 'Can I change the address / number?',
            answer:
              'Any major change in delivery address is not possible after you have placed an order with us. However, slight modifications like changing the flat number, street name, landmark etc. are allowed. If you have received delivery executive details, you can directly call him, else you could contact our customer service team',
          },
          {
            question: 'Unable to view the details in my profile',
            answer:
              'Please check if your app is due for an update. If not, please share the details via support@swiggy.in',
          },
          {
            question: 'Did not receive referral coupon?',
            answer:
              'Referral coupon is given upon the first successful transaction of the referred person. If you still have not received it, kindly send us your details at support@swiggy.in. We will contact you within 48 hours',
          },
          {
            question: 'Unable to view the details in my profile',
            answer:
              'Please check if your app is due for an update. If not, please share the details via support@swiggy.in',
          },
          {
            question: 'Do you accept Sodexo, Ticket Restaurant etc.?',
            answer:
              'We do not accept Sodexo vouchers but we do accept Sodexo card. You can select the Sodexo card option while selecting payment options at the time of order',
          },
        {
            question:'Unable to make payment using Sodexo card on Instamart?',
            answer:
               'Sodexo card can be used to pay for purchase of food and non-alcoholic beverages (for example, fruits, vegetables, biscuits, milk and other grocery items).\n'+
               'Sodexo card cannot be used to buy non-food items (for example Stationary items, shampoo, batteries etc)',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>OTHER FAQS</Text>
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