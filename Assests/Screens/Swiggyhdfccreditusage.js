import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggyhdfccreditusage({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'Where will the cashback be available?',
          answer:
            'Starting 21st June, cashback will be directly credited to your card statement each month, appearing in the following month statement',
        },
        {
            question: 'What if i have multiple Swiggy accounts?',
            answer:
               'If you have multiple Swiggy accounts, you must use the same mobile number registered on the Swiggy app and apply through the Swiggy account where you see the lifetime free offer to get the lifetime free card.',
        },
        {
            question: 'I have issues with cashback on my Swiggy HDFC Bank Credit Card. What should I do?',
            answer:
              'If you have queries regarding calculation of cashback, please reach out to HDFC Bank customer care - If you have queries regarding crediting of cashback, extension of cashback expiry or using Swiggy money on Swiggy, please visit the "Contact Us" section of Swiggy Money page & reach out to Swiggy Customer Care',
          },
          {
            question: 'Can I upgrade my fee-based Swiggy Credit Card to an LTF (Lifetime Free) version?',
            answer:
              'No, the LTF (Lifetime Free) offer is only available to select customers who began applying for the Swiggy Credit Card after May 6, 2024. If your card was issued before this date, or if you started the application process on the Swiggy app before May 6, 2024, your card cannot be converted to the LTF offer.',
          },
          {
            question: 'What happens if I lose my card?',
            answer:
              'You can reach out to HDFC Bank customer care at 1860 202 6161 to get a replacement card.',
          },
          {
            question: 'Why was I only given a credit limit of Rs. 5000 on my LTF Card?',
            answer:
              'This is just a starting limit, and it will be automatically enhanced within 5-7 days',
          },
          {
            question: 'How to get the card statement? What to do if I am facing any issues with the statement?',
            answer:
              'You will get your statement on your registerd email id which you submit with the bank while filling out your Swiggy HDFC Bank credit card application.\n'+
              'For any statement-related queries, you can reach out to HDFC Bank customer care at 1860 202 6161.',
          },
          {
            question: 'Why was my application for an LTF credit card rejected?',
            answer:
              'For specific reasons regarding the rejection, please contact HDFC Bank directly using the application reference number provided. You can reach out to their customer service at 1800 202 6161 for further clarifications.',
          },
          {
            question: 'How do I pay the bill of this credit card? What if I am facing any issues with bill payment?',
            answer:
              'You can head to HDFC Bank website or app to pay your credit card bills. You can also reach out to HDFC Bank at 1860 202 6161 for any further queries on the same.',
          },
          {
            question: 'How do I enable online spends for the card? Why is this needed?',
            answer:
              'After you have gotten your card, you can enable online spends for the card through HDFC Bank website or through manage card section on the card page in the Swiggy App. It is necessary so that you can take benefit from the 10% & 5% cashback that the card offers.',
          },
          {
            question: 'How do I activate the card? Why is this needed?',
            answer:
              'You can activate your card via the Swiggy app if you have applied for the card via Swiggy app. Head to the Swiggy HDFC Bank credit card section in your Accounts page to follow the steps. If you have applied via HDFC Bank you will need to link your card with Swiggy via the Swiggy HDFC Bank credit card section in your accounts page and clicking on the "Link your card" button at the bottom of the page. NOTE: It might take Swiggy 24 hours to know about your card status from the bank, if you are unable to Link your card OR activate your card via Swiggy, hold on for 24 hours to complete the steps',
          },
          {
            question: 'When will I get my card? How do I track my card delivery?',
            answer:
              'You will get to know the decision on your application within 6-8 days after submitting your application via SMS, email from the bank. You can reach out to HDFC Bank for any further questions and concerns about your application at 1860 202 6161',
          },
          {
            question: 'Will I be able to use the card for offline transaction as well?',
            answer:
              'Yes, the card can be used for any transactions, like a normal credit card. Cashback can be earned on online as well as offline transactions according to the benefits & categories described above.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>HDFC CREIT CARD USAGE</Text>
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