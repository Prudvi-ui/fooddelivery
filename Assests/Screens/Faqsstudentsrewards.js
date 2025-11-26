import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Faqsstudentsrewards({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What is Student Rewards Programme?',
          answer:
            'This is a program launched to offer exclusive discounts on Swiggy for college students who have verified their official email address on the Swiggy app. This includes offers such as Swiggy membership at discounted rate, item discounts, flat offers on orders and more.',
        },
        {
            question: 'How can I verify my college email address?',
            answer:
               'Go to your Accounts section on your Swiggy app and click on Student Rewards that will take you to the verification page. Enter your official college email address and to trigger an OTP to your official college email ID. Enter the same on this page to verify. Once verified, you will get access to exclusive campus-only offers.',
        },
        {
            question: 'Who is eligible for these offers?',
            answer:
              'Any student with an active email address currently whitelisted on Swiggy can access these offers. We are continuously adding new institutions. If your college isnt listed, you can request access by emailing us at swiggyforstudents@swiggy.in mentioning your college email domain for whitelisting.',
          },
          {
            question: 'Can I combine student offers with other promotions?',
            answer:
              'Promotional student offers cannot be combined with other promo codes or discounts unless specified.',
          },
          {
            question: 'What happens if my student email is no longer valid?',
            answer:
              'Verified users will have access to exclusive offers for a limited period of time. Once the verification expires, you will have to input your active/ valid college email address to re-verify yourself and avail offers. If you dont have access to an active email address at the time of verification, you cannot avail the exclusive offers.',
          },
          {
            question: 'Who do I contact if I have issues with verification?',
            answer:
              'Reach out to Swiggy Customer Care or write to us at swiggyforstudents@swiggy.in for any issues.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>FAQS- STUDENT REWARDS</Text>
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