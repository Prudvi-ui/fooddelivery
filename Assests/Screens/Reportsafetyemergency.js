import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Reportsafetyemergency({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
            question:'Report Safety incident',
            answer:
               'Please note: We will only be able to address safety- related emgerencies here',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>SAFETY ISSUE</Text>
            <View style={{backgroundColor: 'white',marginTop:10,margin:10,borderRadius:10}}>
                    <View style={{ padding: 20, marginHorizontal: 15,marginTop:15}}>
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
                             <View>
                              <Text style={{ fontSize:14, color:MD2Colors.grey500,marginTop:10}}>{item.answer}</Text>
                              <TouchableOpacity style={{backgroundColor:MD2Colors.orange600,padding:10,borderRadius:10,width:130,marginTop:10}} onPress={()=>navigation.navigate('Othergeneralissues')}>
                                <Text style={{color:'white',textAlign:'center'}}>CHAT WITH US</Text>
                              </TouchableOpacity>
                             </View>
                            )}
                          </View>
                        ))}
                    </View>
            </View>
        </ScrollView>
    </View>
   );
};