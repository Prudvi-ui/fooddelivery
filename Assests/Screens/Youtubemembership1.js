import React,{useState} from 'react';
import {View,Text,Image,ImageBackground,TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Card,Divider,Portal} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Youtubemembership1({navigation}) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const curveHeight =45; // Height of the concave curve for the image
  const cardHeight =400; // Height of the card
  const imageHeight = 240; // Image height inside the card
  const faqData = [
    {
      question: 'Offer Details',
      answer:
        '. This Offer is available to new users only (no past trial of YouTube Premium, YouTube Music Premium, YouTube Red or Google Play Music) in India\n' +
        '. Each new user can redeem only one offer code and it must be redeemed by February 13, 2026 at 11:59pm IST\n' +
        '. To avail this offer, user must be 18 years or older, have a Google account and enter a valid form of payment\n' +
        '. Youtube Premium users will be billed INR 149/month on a recurring monthly basis after the trial period. However the membership can be cancelled anytime\n' +
        '. No refunds for partial billing periods',
    },
    {
        question: 'How to Claim this Offer',
        answer:
           '. Click on Redeem now, enter your code and click next\n' +
           '. User will need to sign in if they are not already signed in\n' +
           '. Click on Try It Free\n' +
           '. Swiggy custom offer will appear below Try It Free\n' +
           '. Enter your payment method and tap Subscribe to complete the registration',
    },
    {
        question:'FAQs',
        answer:
           ' . What is YouTube Premium?\n' +
           ' With a YouTube Premium membership, you can watch ad-free videos on YouTube. Plus, you can download videos to watch offline?and you can play videos in the background while you use other apps. YouTube Music Premium is included in your YouTube Premium membership. Download the YouTube Music app to listen to over 100 million songs ad-free, offline, and while your screen is locked. You can also watch videos on the YouTube Kids app without ads.\n' +
           ' . How many times can I use this free trial offer?\n' +
           ' You can use this offer only one time.\n' +
           ' . What does 2+2 months mean?\n' +
           ' This offer entitles you to 2 codes. Each eligible YouTube account can avail the offer only one time and get 2 months of YouTube Premium for FREE after redeeming a code. The second code can be shared with your friends/family.\n' +
           ' . How much will I be charged after the 2 months free period\n' +
           ' After the 2 months free period, you will be charged the regular recurring monthly price of YouTube premium which is currently INR 149/month.\n' +
           ' . I see two codes for this offer. Which one should I use?\n' +
           ' You can use any of the 2 codes. The other code can be shared with friends/family to avail 2 months of YouTube Premium for FREE\n' +
           ' . I am getting the message that I am ineligible for this offer.\n' +
           ' This offer is only available for new users who have never had a YouTube Premium, YouTube Music, YouTube Red or Google Play Music paid subscription or trial.\n' ,
    },
  ];
  
 return (
 <View style={{flex:1,backgroundColor:'white'}}>
   <ScrollView contentContainerStyle={{paddingBottom:200}}>
      <ImageBackground
        source={{
          uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACoCAMAAABt9SM9AAAAA1BMVEX3AiuJe8NNAAAAR0lEQVR4nO3BAQEAAACCIP+vbkhAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO8GxYgAAb0jQ/cAAAAASUVORK5CYII=',
        }}
        style={{height: 350,justifyContent: 'flex-start',alignItems: 'flex-start',padding: 20}}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
          <IconButton icon="arrow-left" size={26} iconColor="white" style={{ marginTop: 35 }} />
          <Text style={{fontSize: 21,fontWeight: '500',marginLeft: 80,color: 'white',bottom: 40}}>Membership Privileges</Text>
        </TouchableOpacity>
      </ImageBackground>
      <View style={{width: '85%',height: cardHeight,backgroundColor: 'white',borderRadius: 20,overflow: 'hidden',elevation: 5,marginBottom:120,alignSelf: 'center',paddingBottom: 20,padding:17,bottom:240,}}>
        {/* Image with inverted concave bottom */}
        <View
          style={{width: '100%',height: imageHeight,backgroundColor: 'white',overflow: 'hidden',position: 'relative'}}>
          <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCwQNxuofhVwX2xyZhUYcD-TvVASURSJgSMyT99pwcAabSHarT_5jW5JbcjeCjRNAIaCE&usqp=CAU'}}style={{width: '100%',height: '100%',position: 'absolute',top: 0,left: 0,right: 0,bottom: 0,borderRadius:10}}/>
          {/* Adding the inverted concave effect at the bottom */}
          <View style={{position: 'absolute',bottom:-15,left:-12,right:-12,height:50,backgroundColor: 'white',borderTopLeftRadius:curveHeight,borderTopRightRadius: curveHeight,zIndex: 2}}/>
        </View>
        <View style={{ padding:20,bottom:40}}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#222',textAlign:'center'}}>Youtube Premium</Text>
          <Text style={{ fontSize: 17, color: '#222', marginTop: 5 ,fontWeight:'bold',textAlign:'center'}}>Get free 2+2 months oh YouTube Premium</Text>
          <Text style={{ fontSize: 16, color: '#555', marginTop: 5,textAlign:'center'}}>For you & a friend. Enjoy ad-free videos!</Text>
          <TouchableOpacity style={{backgroundColor:MD2Colors.grey100,borderRadius:20,width:150,alignSelf:'center',padding:10}}>
            <Text>valid till 31st Mar'26</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{backgroundColor: 'white' }}>
      <Card style={{ backgroundColor: MD2Colors.white, marginHorizontal: 15,marginTop:-300}}>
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
      <LinearGradient colors={['#fff2cc', '#CD9FCC']} start={{ x: 0.4, y: 0.4}} end={{ x: 1, y: 1}}style={{flexDirection: 'row',borderRadius: 12,padding: 16,margin: 10,alignItems: 'center',justifyContent: 'space-between'}}>
      <View style={{ flex: 1, marginRight: 10 }}>
        <Text style={{fontWeight: 'bold',color: '#1c1c1c',fontSize: 15}}>Explore multiple offers across brands & save beyond Swiggy!</Text>
        <TouchableOpacity onPress={()=>navigation.navigate('Ourprivilegesviewall')}>
          <Text style={{color: '#ff4d00',marginTop: 6,fontWeight: '600'}}>View all offers {'>'}</Text>
        </TouchableOpacity>
      </View>
      <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLCfdWyeeHdOb95ISemTo5rIUKfsE3HG6e-g&s'}}style={{ width: 60, height: 60,borderRadius:15}}resizeMode="contain"/>
    </LinearGradient>
    </ScrollView>
    <View style={{position: 'absolute',bottom: 0,width: '100%',backgroundColor:MD2Colors.white,alignItems: 'center',paddingVertical: 15}}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Text style={{ fontSize: 20 }}>🎁</Text>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color:MD2Colors.orange700}}>LIMITED TIME DISCOUNT</Text>
            <Text style={{ fontSize: 20 }}>🎁</Text>
        </View>
        <TouchableOpacity style={{width:'100%',paddingLeft:27}} onPress={() => navigation.navigate('Paymentbuyone')}>
            <LinearGradient colors={[MD2Colors.orange500,MD2Colors.pink500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{padding: 10,marginTop: 10,borderRadius: 20,width: '95%',alignItems: 'center'}}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white' }}>Buy One at ₹25</Text>
                <Text style={{ fontSize: 14, color: 'white', marginTop: 5 }}>for 3 months (GST will apply)</Text>
            </LinearGradient>
        </TouchableOpacity>
    </View>
 </View>   
  );
};
