import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Emifaqs({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'How will my EMI be charged?',
          answer:
            'It will take 3-5 working days for your EMI provider to process your EMI. Once processed, your EMI will be charged monthly based on your credit card billing cycle or as per your provider instructions.',
        },
        {
            question: 'Are there any fees or down payment?',
            answer:
               'Yes, banks often charge a one-time processing fee along with GST or other taxes on EMI interest. For instance, HDFC may charge a Rs 199 processing fee plus GST, totaling Rs 235, which is billed with the first installment. Additionally, if the total interest over 3 months is Rs 161, GST on this interest will be 18% i.e. Rs 29, distributed over the 3 months',
        },
        {
            question: 'What is the minimum amount to avail EMI?',
            answer:
              'You can opt for EMIs ranging from 3 to 6 months on HDFC credit cards for transactions above Rs 3000.',
          },
          {
            question: 'Can I use my Swiggy Money along with EMI?',
            answer:
              'Yes. Swiggy Money can be used for payment and the remaining amount can be converted into EMI.',
          },
          {
            question: 'After selecting a particular tenure in the initial payment stage, Can the Cx foreclose the EMI?',
            answer:
              'Yes, you can foreclose your EMI. However, you will need to check with your respective bank for the specific foreclosure process and any applicable charges. If you are considering foreclosure, we recommend contacting your bank directly to get all the necessary details.',
          },
          {
            question: 'How can a Cx check if he/she is eligible for EMI?',
            answer:
              'EMI is available if your cart value is above Rs 3000 and you have an HDFC credit card.',
          },
          {
            question: 'What is the MOV for EMI transactions?',
            answer:
              'The minimum order value required to avail the EMI payment option is RS.3000/-.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>EMI</Text>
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