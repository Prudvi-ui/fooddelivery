import React,{useState} from 'react';
import {View,Text,Image,ImageBackground,TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Card,Divider,Portal} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Audiblemembership1({navigation}) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const curveHeight =45; // Height of the concave curve for the image
  const cardHeight =400; // Height of the card
  const imageHeight = 240; // Image height inside the card
  const faqData = [
    {
      question: 'Offer Details',
      answer:
        '. Swiggy One/One Lite/One BLCK members are eligible for a free 3 months trial of Audible Premium Plus membership\n' +
        '. The free trial benefits will be activated in your Audible account as soon as you sign up for the Audible membership during the offer period, provide the coupon code and complete all the required steps\n' +
        '. Offer available once per user\n' +
        '. Current customers of Audible are not eligible for this offer',
    },
    {
        question: 'How to Claim this Offer',
        answer:
           '. Copy the voucher code displayed\n' +
           '. Visit www.audible.in/swiggyone or click the redirection link\n' +
           '. Enter voucher code in the box labelled Enter your code here and click Redeem now\n' +
           '. Login with your Amazon account and choose credit/debit card or UPI (Super-fast signup with UPI!) for membership sign-up. Rupees Two(Rs. 2) will be charged \n' +
           '. Our membership starts Subscription auto-renews at INR 199/month after the free period. Cancel anytime\n' +
           '. Subject to Terms & Conditions on https://www.audible.in/legal/gift-terms',
    },
    {
        question:'FAQs',
        answer:
           ' . What is Audible Premium Plus?\n' +
           ' Audible is a membership service that provides customers with a huge selection of audiobooks as well as podcasts, exclusive originals and more. Audible members get a full Audible listening experience, including your choice of the latest best sellers and new releases, as well as access to the entire Plus Catalogue.\n' +
           ' . Is there any cost involved in signing up for trial?\n' +
           ' While the trial membership is free, a non-refundable charge of INR 2 will be applied for payment instrument verification when signing up.\n' +
           ' . What happens after the 3-month free trial?\n' +
           ' After the trial ends, you will be charged the regular membership fee as per Audibles terms. You can cancel your membership anytime during or after the trial period.\n' +
           ' . Can I use the coupon code more than once?\n' +
           ' No, each eligible customer can redeem the coupon and avail the benefit only once.\n' +
           ' . Are there any additional taxes or charges?\n' +
           ' All applicable taxes and levies, including sales tax, service tax, and GST, are payable by the customer.\n' +
           ' . Are there any restrictions on payment options?\n' +
           ' The offer is valid only with the payment options available on Audible.in and purchases made through eligible devices or applications.\n' ,
    },
  ];
  
return (
 <View style={{flex:1,backgroundColor:'white'}}>
   <ScrollView contentContainerStyle={{paddingBottom:200}}>
      <ImageBackground
        source={{
          uri: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQA9wMBIgACEQEDEQH/xAAYAAEBAQEBAAAAAAAAAAAAAAAAAQIDB//EABoQAQEBAAMBAAAAAAAAAAAAAAARARIxQSH/xAAXAQEBAQEAAAAAAAAAAAAAAAAAAQIF/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwD0TkVhp1XMrWa1msYuaFbzVYzVqLWlYq0iVqlZpSFaq1mlFrVGaVCqVKlVK1SsUpCtM7pU3SJQ3Wd1N1pF3U3U3U3VFqJUoNUZrNVK3Tdc+RyCtjHIFdVrKVFbzVzWCiVurmsVahWqVmlIOlKxSkG6VilIN0rFKQrdKxSkGqlZqUGqVmpuqlaqbrNKou6lTdSiVd0rO79SrCrU1KlEXdTdQAAB2qVmjLbdKxSrEbq1zq0iVurXOrQrYxShWysUoV0pXOlErfJKzShWqVmlWFWpupU3SDVSs1KRK1upupus7qlaKzUqlaqVKglaqVE0VrdRKA60rNKwq0rNK1ErdKxSkK3SsVaQbpWKUiNjFWpCtG6zTdWFapWKtIVoZpSFWpUSqtWlZ3Uola3UqdmiVajNWqi0rIC03WQWqIC10Ss1KzF3WqVimaqV0zSsUolbpWM1aQrdSpSiLWs1gzQb3UqUBrNGSg1UqUBUKyDW6m6iapVohQBCgtQQFEAKIAtSs1UVaVBUXNWs0IjWa1XOrQbGaoLVZKDQzVzQUSlBQQFESgtTQ0ARFFpUQF3SoAqAAJoKhUpWRaazVrSFWoA1VrJQaq1laDQlMBoQBRAFEVARUATTRQEAAKICABUoKuiUFZRKiIq1BWWqJgC1WVBqjK0GlZq5ouNYJigAAoioomqgIKigipohuoLASqQBABQBFcwKIhieisqqZpVGlZU1FMBFa8MTFwXGsDAFDAVQEBPVPQTUXU0BnV1FFzoRQAAQM7VFTFBFcFBWUQFZXAFRWgNFARVxcUFxcXARRcQBoBFQBRNTQEZ1FFCqAACKAAuAIr//2Q==',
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
          <Image source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj4WQCIp_ijODrjdOXGinBc4KZ9LB77EdlUYnuvGOC_oPZoReQvV8aaYWxOlw0xagU1As&usqp=CAU'}}style={{width: '100%',height: '100%',position: 'absolute',top: 0,left: 0,right: 0,bottom: 0,borderRadius:10}}/>
          {/* Adding the inverted concave effect at the bottom */}
          <View style={{position: 'absolute',bottom:-15,left:-12,right:-12,height:50,backgroundColor: 'white',borderTopLeftRadius:curveHeight,borderTopRightRadius: curveHeight,zIndex: 2}}/>
        </View>
        <View style={{ padding:20,bottom:40}}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#222',textAlign:'center'}}>Audible</Text>
          <Text style={{ fontSize: 17, color: '#222', marginTop: 5 ,fontWeight:'bold',textAlign:'center'}}>Try 3 Months</Text>
          <Text style={{ fontSize: 16, color: '#555', marginTop: 5,textAlign:'center'}}>of Audible Premium Plus</Text>
          <TouchableOpacity style={{backgroundColor:MD2Colors.grey100,borderRadius:20,width:150,alignSelf:'center',top:20,padding:10}}>
            <Text>valid till 31st Dec'25</Text>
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
