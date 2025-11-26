import React,{useState} from 'react';
import {View,Text,Image,ImageBackground,TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Card,Divider,Portal} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Yatramembership1({navigation}) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const curveHeight =45; // Height of the concave curve for the image
  const cardHeight =400; // Height of the card
  const imageHeight = 240; // Image height inside the card
  const faqData = [
    {
      question: 'Offer Details',
      answer:
        '. Swiggy One/One Lite/One BLCK members can avail up to Rs. 2000 off on flight booking from Yatra using the coupon\n' +
        '. The offer is valid for domestic flights only and no minimum order value is required\n' +
        '. The offer is valid only on confirmed bookings from Yatra website/app\n' +
        '. The offer is valid only once per user during the offer period',
    },
    {
        question: 'How to Claim this Offer',
        answer:
           '. Customers need to download Yatra Android/iOS app or visit www.yatra.com on their desktop/mobile browser\n' +
           '. Login/register to create your account\n' +
           '. Select Departure From/Going To cities and other required sections and press Search\n' +
           '. Select Book Now for your preferred flight among the options\n' +
           '. n the Promo Code section, apply your promo code and to get Flat Rs. 666 off per passenger and max discount up to Rs. 2000 on domestic flights\n' +
           '. Enter your details under Contact Information and confirm the total amount to be paid by clicking on Continue tab\n' +
           '. Make the payment and complete your booking to avail the offer',
    },
    {
        question:'FAQs',
        answer:
           ' . Is there a minimum order value to avail the discount?\n' +
           ' No, there is no minimum order value to avail the discount.\n' +
           ' . Is there a maximum limit on the discount value?\n' +
           ' Yes, a user can avail a maximum discount of Rs. 2000 under this offer.\n' +
           ' . What is the eligibility criteria for this offer?\n' +
           ' The offer is valid only for existing Swiggy One/One Lite/One BLCK members to book a domestic flight from Yatra website/app.\n' +
           ' . Can I reuse my coupon code after canceling a flight booking where the coupon code was applied?\n' +
           ' No, the offer is valid only once per user during the offer period and cant be reused.\n' +
           ' . Can I club the discount of this offer with another offer?\n' +
           ' No, this offer cannot be combined with any other offer/scheme for flight booking.\n' +
           ' . Are there any other terms and conditions that I should know?\n' +
           ' Yes, this offer is not valid on any affiliate marketing channels and Yatra reserves the right to withdraw, modify or replace this offer without prior notice and the same is at the sole discretion of the company.\n' ,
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
          <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqnbvnEWhb2YZ3KcuQvZSkWI_vyLpc31ljlQ&s'}}style={{width: '100%',height: '100%',position: 'absolute',top: 0,left: 0,right: 0,bottom: 0,borderRadius:10}}/>
          {/* Adding the inverted concave effect at the bottom */}
          <View style={{position: 'absolute',bottom:-15,left:-12,right:-12,height:50,backgroundColor: 'white',borderTopLeftRadius:curveHeight,borderTopRightRadius: curveHeight,zIndex: 2}}/>
        </View>
        <View style={{ padding:20,bottom:40}}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#222',textAlign:'center'}}>Yatra</Text>
          <Text style={{ fontSize: 17, color: '#222', marginTop: 5 ,fontWeight:'bold',textAlign:'center'}}>Enjoy flat 666 off</Text>
          <Text style={{ fontSize: 16, color: '#555', marginTop: 5,textAlign:'center'}}>per passenger up to 2000 on domestic flight booking</Text>
          <TouchableOpacity style={{backgroundColor:MD2Colors.grey100,borderRadius:20,width:150,alignSelf:'center',top:20,padding:10}}>
            <Text>valid till 31st July'25</Text>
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
