import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Partneronboarding({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'I want to partner my restaurant with Swiggy',
          answer:
            'PARTNER WITH US\n'+
            'SEND AN EMAIL\n'+
            'We will revert within 24-48 hrs',
        },
        {
            question: 'What are the mandatory documents needed to list my restaurant on Swiggy?',
            answer:
               'Copies of the below documents are mandatory\n'+
               'FSSAI Licence OR FSSAI Acknowledgement\n'+
               'Pan Card\n'+
               'GSTIN Certificate\n'+
               'Cancelled Cheque OR bank Passbook\n'+
               'Menu\n'+
               'I want to opt-out from Google reserve\n'+
               'SEND AN EMAIL',
        },
        {
            question: 'After I submit all documents, how long will it take for my restaurant to go live on Swiggy?',
            answer:
              'After all mandatory documents have been received and verified it takes upto 7-10 working days for the onboarding to be completed and make your restaurant live on the platform.',
          },
          {
            question: 'What is this one time Onboarding fees? Do I have to pay for it while registering?',
            answer:
              'This is a one-time fee charged towards the system & admin costs incurred during the onboarding process. It is deducted from the weekly payouts after you start receiving orders from Swiggy.',
          },
          {
            question: 'Who should I contact if I need help & support in getting onboarded?',
            answer:
              'You can connect with Partner Support on 080-67466777/68179777 or write to onboarding@swiggy.in',
          },
          {
            question: 'How much commission will I be charged by Swiggy?',
            answer:
              'The commission charges vary for different cities. You will be able to see the commission applicable for you once the preliminary onboarding details have been filled.',
          },
          {
            question: 'I dont have an FSSAI licence for my restaurant. Can it still be onboarded?',
            answer:
              'FSSAI licence is a mandatory requirement according to the governments policies. However, if you are yet to receive the licence at the time of onboarding, you can proceed with the acknowledgement number which you will have received from FSSAI for your registration.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>PARTNER ONBOARDING</Text>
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