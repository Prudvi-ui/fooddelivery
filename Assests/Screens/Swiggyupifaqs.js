import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggyupifaqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What is Swiggy UPI and how does it work?',
          answer:
            'Swiggy UPI is an integrated payment method within the Swiggy app that allows you to complete UPI transactions without redirecting to external apps. Simply link your bank account to Swiggy UPI and make payments directly by entering your UPI PIN within the Swiggy app.',
        },
        {
            question: 'How to set up Swiggy UPI for the first time?',
            answer:
               'To set up Swiggy UPI, you can either:\n'+
               '1. Go to the "Payment Modes" section under Your Account section in the Swiggy app, select "Swiggy UPI," and follow the prompts to link your bank account and verify your mobile number.\n'+
               '2. Go to the payments page, Select "Try Swiggy UPI" within the UPI section, and follow the prompts to link your bank account and verify your mobile number.',
        },
        {
            question: 'What are the requirements for setting up Swiggy UPI (e.g., bank account details, mobile number synchronization)?',
            answer:
              'You need access to the mobile number linked to your bank account and there should be an SMS balance on your linked mobile number. No additional bank account details are required during the setup.',
          },
          {
            question: 'Is there any verification process involved in the setup?',
            answer:
              'Yes, you will need to verify your mobile number to ensure it matches the number linked to your bank account',
          },
          {
            question: 'Can I register for UPI without linking my mobile no. in the bank account?',
            answer:
              'No, the mobile number used for UPI registration must be linked to your bank account.',
          },
          {
            question: 'I am unable to set up Swiggy UPI. What should I do?',
            answer:
              'If you face issues setting up Swiggy UPI, restart the onboarding process from the payment settings or account management section. Ensure your mobile number is linked to your bank account and has proper network connectivity',
          },
          {
            question: 'What if I change my mobile handset and want to use UPI on the new device with the same number?',
            answer:
              'If you change your handset, you need to reinitiate the setup process on the new device using the same mobile number.',
          },
          {
            question: 'Can my family use my Swiggy account to set up their Swiggy UPI account? How will that work?',
            answer:
              'Each UPI account is linked to a unique mobile number and bank account. Family members can use the same Swiggy account but will have separate UPI accounts linked to their respective mobile numbers.',
          },
          {
            question: 'If I delete/uninstall the app from my phone by mistake, will I have to register again?',
            answer:
              'Yes, you will need to go through the setup process again if you reinstall the app.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>UPI FAQS</Text>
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