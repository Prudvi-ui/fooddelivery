import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Faqscorporaterewards({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What is the Corporate Rewards Programme?',
          answer:
            'In this Programme, Swiggy offers exclusive rewards and offers that are available only to verified employees. This includes offers such as Subscription to loyalty programs such as Swiggy One, Discount on specific items, Flat Discount on Large Orders, etc.',
        },
        {
            question: 'How can I / my company employees get access to these offers?',
            answer:
               'Go to your Accounts section on your Swiggy app and click on Corporate Rewards that will take you to the verification page. Enter your official work email address to trigger an OTP to your official college email ID. Enter the same on this page to verify. Once verified, you will get access to exclusive offers',
        },
        {
            question: 'Who is eligible for these offers?',
            answer:
              'Any employee with an active email address of a company that is part of the programme. We are continuously adding new companies. If your company isnt listed, you can request access by emailing us or asking your HR/Admin to reach out at swiggyforwork@swiggy.in with your official email domain for enabling.\n'+
              'It is to be noted that each employee email can only be verified once to ensure fairness and prevent misuse',
          },
          {
            question: 'Can I combine corporate offers with other promotions?',
            answer:
              'Promotional corporate offers cannot be combined with other promo codes or discounts unless specified.',
          },
          {
            question: 'What happens if my corporate email is no longer valid?',
            answer:
              'You will lose access to the corporate offers once your verification is no longer valid.',
          },
          {
            question: 'Who do I contact if I have issues with verification?',
            answer:
              'Reach out to Swiggy Customer Care or write to us at swiggyforwork@swiggy.in for any issues.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>FAQS- CORPORATE REWARDS</Text>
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