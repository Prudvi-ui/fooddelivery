import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggymoneyfaqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'What are the latest changes on Swiggy Money?',
          answer:
            'We recently launched a new Swiggy Money experience which comes with additional benefits to users. Swiggy Money will be powered by gift cards now. Users will move to this new experience progressively due to which, you might notice some changes in your Swiggy Money experience -\n'+
            '1. If you dont see the transaction statement, it will be available soon. You can reach out to Swiggy support to get assistance before that.\n'+
            '2. For users whose wallet was created with ICICI before 30-06-2023, it will be discontinued and any outstanding balance will automatically reflect as a gift card under Swiggy Money.\n'+
            '3. In case of any concerns regarding your balance post 30-06-2023, you can reach out to Swiggy support and your concern will be resolved on priority',
        },
        {
            question: 'How do the latest changes on Swiggy Money impact my balance?',
            answer:
               'Your balance with Swiggy Money will not be impacted. In case of any concerns regarding your balance, you can reach out to Swiggy support and your concern will be resolved on priority',
        },
        {
            question: 'How do I add Swiggy Money balance in my account?',
            answer:
            'You can claim the Swiggy Money vouchers purchased from 3rd party apps or received from your friends, employers etc. on Swiggy app (Swiggy -> Accounts -> Swiggy Money). You can also opt in for refunds in Swiggy Money',
          },
          {
            question: 'Where can I use Swiggy Money balance?',
            answer:
              'Swiggy Money can be used to pay for the orders across different categories on Swiggy (Food, Instamart, DineOut, Genie etc.). Choose the Swiggy Money option on Swiggy payments page to use the balance.',
          },
          {
            question: 'How do I add Swiggy Gift Voucher balance to my account?',
            answer:
              'You can enter the 16-digit code and 4 digit PIN received in email or SMS on Swiggy Money page after logging in to the Swiggy app.',
          },
          {
            question: 'What should I do if I am not able to use my Swiggy Money balance?',
            answer:
              'Keep the Gift card reference ID or transaction ID handy and contact Swiggy support team for assistance.',
          },
          {
            question: 'Is my money safe with Swiggy Money?',
            answer:
              'Yes, Swiggy Money is powered by Razorpay and falls under RBI regulated Gift PPIs (cards)',
          },
          {
            question: 'Do I need to upload any documents in order to use Swiggy Money?',
            answer:
              'No. You can start using Swiggy Money just by logging in to Swiggy and claiming your Swiggy Money vouchers.',
          },
          {
            question: 'Can I transfer my Swiggy Money balance to my bank account?',
            answer:
              'No, you cannot transfer your Swiggy Money balance to your bank account.',
          },
          {
            question: 'Where can I view my Swiggy Money transactions?',
            answer:
              'You can access Swiggy Money from the My Account screen. You can view your transaction history details by clicking on the Swiggy Money section.',
          },
          {
            question: 'Does Swiggy Money expire?',
            answer:
              'Starting July 23, all Swiggy Money credits will carry a validity of 365 days from the day you add balance on the Swiggy app. You can check the validity against each transaction on Swiggy Money page. The purchaser of gift card may request for the revalidation of the expired gift card. Upon receipt of such a request the gift card may be revalidated after due verification as per PPI master direction',
          },
          {
            question: 'Can I close my Swiggy Money account?',
            answer:
              'Please get in touch with our Customer Care team in case you wish to close your account.',
          },
          {
            question: 'Someone misused my Swiggy Money balance. How do I report it?',
            answer:
              'Please get in touch with our Customer Care team who will record your complaint and block your account. We will then follow the RBI mandated redressal mechanism to resolve your queries',
          },
          {
            question: 'I changed my mind, I dont want my refund to go to my Swiggy Money.',
            answer:
              'Sorry, once your refund has gone to your Swiggy Money, it cannot be undone. However, you can use the amount in the wallet for your next order on Swiggy.',
          },
          {
            question: 'Can I transfer my Swiggy Money balance to another Swiggy Money?',
            answer:
              'As of now we do not support this functionality.\n'+
              'I opted for a refund to my Swiggy Money account, but it is not credited.\n'+
              'We are extremely sorry for the inconvenience. Please reach out to our Customer Care team for a swift resolution.\n'+
              'I am not able to pay using Swiggy Money even after claiming the voucher.\n'+
              'Please reach out to our Customer Care team for a swift resolution',
          },
          {
            question: 'Can I pay for an order using Swiggy Money and other payment methods?',
            answer:
              'Yes. You can use Swiggy Money along with another payment instrument to pay for an order, provided the amount available in Swiggy Money is lower than the order value.',
          },
          {
            question: 'My order transaction failed but money was deducted from my Swiggy Money',
            answer:
              'We are sorry if you faced this issue. Please get in touch with our Customer Care team for a swift resolution.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>SWIGGY MONEY FAQS</Text>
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