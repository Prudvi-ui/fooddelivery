import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Instamartonboarding({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'I want to partner with Instamart',
          answer:
            'You can visit PARTNER WITH INSTAMART App',
        },
        {
            question: 'How many cities does Instamart operate in?',
            answer:
               'Instamart proudly serves customers in 30 vibrant cities and is consistently expanding its reach to bring convenience and quality to even more locations. We are dedicated to continuous growth, ensuring that more communities can benefit from our top-notch services.',
        },
        {
            question: 'What is the time to onboard?',
            answer:
              'The onboarding duration is tailored to each product and brand, contingent upon their adherence to our comprehensive onboarding guidelines. We meticulously assess each application to ensure a smooth and efficient integration into the Instamart platform, promising only the finest selections for our esteemed customers.',
          },
          {
            question: 'What flavour/grammage moves the best?',
            answer:
              'The popularity of specific flavours and gram sizes is subject to variation across different categories.',
          },
          {
            question: 'What are the expected volumes in the first 30 days?',
            answer:
              'The projected sales volumes in the initial 30 days are highly dependent on the brands reputation and market strategy. We provide personalized support to help each brand maximize its potential, ensuring a successful launch and sustained growth on our platform.',
          },
          {
            question: 'Do I get sales data?',
            answer:
              'Yes, we furnish detailed day-level sales data, empowering brands with the insights needed to make informed, strategic decisions. This data-driven approach enables our partners to optimize their offerings and enhance their performance continuously',
          },
          {
            question: 'How do ads work?',
            answer:
              'Our dedicated advertising portal offers a robust platform for running targeted search ads. Brands can leverage this tool to increase visibility, drive traffic, and boost sales, all while benefiting from our comprehensive support and expertise in digital marketing.',
          },
          {
            question: 'What are the opportunities for expansion into new cities/SKUs?',
            answer:
              'Expansion into new cities or the introduction of additional SKUs is evaluated based on the performance of existing products. Our team conducts thorough assessments to determine the viability and potential success of such expansions, ensuring that each decision aligns with our strategic growth objectives and market demand.',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>INSTAMART ONBOARDING</Text>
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