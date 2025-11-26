import React from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Helpprofile({navigation}) {
    const faqData = [
        {question: 'Swiggy One FAQs',screen:'Swiggyonefaq'},
        {question: 'General Issues',screen:'Generalissues'},
        {question: 'Partner Onboarding',screen:'Partneronboarding'},
        {question: 'Report Safety Emergency',screen:'Reportsafetyemergency'},
        {question: 'Instamart Onboarding',screen:'Instamartonboarding'},
        {question: 'Legal, Terms & Conditions',screen:'Legaltermsconditions'},
        {question: 'FAQs',screen:'Faqs'},
        {question: 'Swiggy Money FAQs',screen:'Swiggymoneyfaqs'},
        {question: 'Swiggy Dineout FAQs',screen:'Swiggydineoutfaqs'},
        {question: 'IRCTC FAQs',screen:'Irctcfaqs'},
        {question: 'Swiggy HDFC Bank Credit Card - Features',screen:'Swiggyhdfccreditfeatures'},
        {question: 'Swiggy HDFC Bank Credit Card - Usage',screen:'Swiggyhdfccreditusage'},
        {question: 'Swiggy UPI FAQs',screen:'Swiggyupifaqs'},
        {question: 'EMI FAQs',screen:'Emifaqs'},
        {question: 'Swiggy Scenes FAQs',screen:'Swiggyscenesfaqs'},
        {question: 'FAQs - Student Rewards Programme',screen:'Faqsstudentsrewards'},
        {question: 'FAQs - Corporate Rewards Programmme',screen:'Faqscorporaterewards'},
        {question:'Swiggy Anti Discrimination Policy',screen:'Antidiscrimination'}
    ];
    return(
       <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
          <TouchableOpacity onPress={()=> navigation.goBack()}>
            <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:43}}>Help & Support</Text>
            </View>
          </TouchableOpacity>
          <ScrollView contentContainerStyle={{paddingBottom:90}}>
          <Card style={{marginTop:35,borderRadius:10,backgroundColor:'white',margin:10,height:80}}>
            <View style={{flexDirection:'row',justifyContent:'space-between',margin:10}}>
                <Text style={{fontWeight:'500',fontSize:18}}>You have 0 active refund</Text>
                <IconButton icon={"currency-inr"} size={30} iconColor='black' style={{marginTop:10,backgroundColor:'#c7e9c0',padding:5}}/>
            </View>
            <TouchableOpacity onPress={()=> navigation.navigate('Refundstatus')}>
              <Text style={{fontWeight:'600',fontSize:17,color:MD2Colors.orange500,margin:10,bottom:50}}>VIEW MY REFUNDS {'>'}</Text>
            </TouchableOpacity>
          </Card>
          <Text style={{fontSize:18,fontWeight:'500',marginTop:15,marginLeft:20}}>RECENT ORDER</Text>
          <Card style={{marginTop:15,borderRadius:10,backgroundColor:'white',margin:10,height:165}}>
            <Text style={{fontWeight:'bold',fontSize:16,margin:10}}>Sri Gruhalaxmi Home Foods</Text>
            <Text style={{color:'grey',left:12}}>Madhavadhara</Text>
            <Text style={{fontSize:16,color:'grey',left:12}}>498</Text>
            <View style={{borderBottomColor:'grey',borderBottomWidth:1,borderStyle:'dashed',marginVertical:10}}/>
            <Text style={{fontSize:15,color:'grey',marginTop:3,left:10}}>Badam Milk(3),Kalakand(1)</Text>
            <Text style={{fontSize:15,color:'grey',marginTop:1,left:10}}>October 20, 1:56 PM</Text>
          </Card>
          <Text style={{fontSize:18,fontWeight:'500',marginTop:15,marginLeft:20}}>HELP WITH OTHER QUERIES</Text>
          <Card style={{marginTop:15,borderRadius:10,backgroundColor:'white',margin:10}}>
            <View style={{ padding: 20 }}>
                {faqData.map((item, index) => (
                    <View key={index} style={{ marginBottom: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text style={{ fontWeight: '500', fontSize: 15, flex: 1, paddingRight: 10 }}>{item.question}</Text>
                            <IconButton
                               icon="chevron-right"
                               iconColor={MD2Colors.grey500}
                               onPress={() => navigation.navigate(item.screen)}
                />
                </View>
                <Divider style={{ marginVertical: 10,borderWidth:0.2,borderColor:'grey'}} />
                </View>
                ))}
            </View>
          </Card>
          </ScrollView>
        </View>
    );
};
