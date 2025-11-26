import React,{useState} from 'react';
import {View,Text,Image,ImageBackground,TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Card,Divider,Portal} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Amazonmembership1({navigation}) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const curveHeight =45; // Height of the concave curve for the image
  const cardHeight =400; // Height of the card
  const imageHeight = 240; // Image height inside the card
  const faqData = [
    {
      question: 'Offer Details',
      answer:
        '. Swiggy One/One Lite members can get Rs.150 off on their Amazon Prime membership using the code to add voucher balance (Rs.150) in his/her Amazon.in account.\n' +
        '. Amazon Prime voucher can be claimed/redeemed once per calendar year regardless of where the voucher is obtained from.\n' +
        '. Amazon Prime membership activated via Amazon Prime voucher cant be cancelled and is non-refundable \n' +
        '. Amazon Prime vouchers cannot be transferred for value or redeemed for cash.\n' +
        '. Customers can add a maximum balance of Rs.1799 to their Amazon Prime voucher balance.\n' +
        '. This offer is not applicable for One Lite memberships purchased via Dineout.',
    },
    {
        question: 'How to Claim this Offer',
        answer:
           '. Click on Reveal my code.\n' +
           '. Copy your 13-digit code alphanumeric code\n' +
           '. Visit www.amazon.in/vouchers\n' +
           '. Paste/enter the voucher code.\n' +
           '. Click on "Add Voucher". The amount is now updated as your Prime Voucher balance.\n' +
           '. Click on Prime Voucher and choose your Prime plan.\n' +
           '. Pay through eligible voucher balance. Pay the balance amount through other payment modes (UPI, debit & credit cards, net banking).\n' +
           '. Select an address and complete your sign-up journey. \n',
    },
    {
        question:'FAQs',
        answer:
           ' . What are vouchers?\n' +
           ' Vouchers are prepaid payment instruments that can be used for specific products on Amazon.in or its app. The two types of vouchers are Amazon Shopping Voucher and Amazon Prime Voucher.\n' +
           ' . What are Amazon Prime Vouchers?\n' +
           ' Amazon Prime Vouchers are prepaid instruments used to purchase Amazon Prime memberships (3-months, 12-months, Prime Shopping edition, or Prime Lite) or Amazon Pay Anytime Gift cards (inactive zero value). These vouchers expire 12 months after activation and cannot be transferred or cancelled once issued. They are not valid on Amazon Business accounts.\n' +
           ' . How is a voucher different from an Amazon Pay Gift Card?\n' +
           ' Both Amazon Pay Gift Cards and vouchers are prepaid instruments issued by Pine Labs. However, Amazon Pay Gift Cards are accepted wherever Amazon Pay balance is used, while vouchers are restricted to specific products. For example, Amazon Prime Vouchers can only be used for Amazon Prime memberships, and Amazon Shopping Vouchers are for physical products on Amazon.in.\n' +
           ' . How do I add a voucher to my account?\n' +
           ' Go to "Amazon Vouchers" under the Gift Cards and Vouchers section on Amazon Pay. Enter the 13-character voucher code (excluding hyphens) and click "Add to your Vouchers". Do not enter the Reference ID, which is 16 digits long and contains only numbers.\n' +
           ' . Which transactions can I use the Amazon Prime Voucher for?\n' +
           ' Amazon Prime Vouchers cannot be used for other physical or digital products, including Global Store products, recharges, bill payments, ticket bookings, financial products, pre-loaded Amazon Pay gift cards, or mixed item orders with non-eligible items.\n' +
           ' . Are there transactions where the voucher code is not applicable?\n' +
           ' Amazon Prime Vouchers cannot be used if you have an existing Prime membership activated through a telecom provider (e.g., Airtel, VI, Jio)\n' ,
    },
  ];
  
return (
 <View style={{flex:1,backgroundColor:'white'}}>
   <ScrollView contentContainerStyle={{paddingBottom:200}}>
      <ImageBackground
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThzJ5E5wP97aw_WTsoMi1NuhMxI4mtDrP9jA&s',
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
          <Image source={{uri: 'https://m.media-amazon.com/images/G/01/primevideo/seo/primevideo-seo-logo.png'}}style={{width: '100%',height: '100%',position: 'absolute',top: 0,left: 0,right: 0,bottom: 0,borderRadius:10}}/>
          {/* Adding the inverted concave effect at the bottom */}
          <View style={{position: 'absolute',bottom:-15,left:-12,right:-12,height:50,backgroundColor: 'white',borderTopLeftRadius:curveHeight,borderTopRightRadius: curveHeight,zIndex: 2}}/>
        </View>
        <View style={{ padding:20,bottom:40}}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#222',textAlign:'center'}}>Amazon Prime</Text>
          <Text style={{ fontSize: 17, color: '#222', marginTop: 5 ,fontWeight:'bold',textAlign:'center'}}>Get 150 off on any plan</Text>
          <Text style={{ fontSize: 16, color: '#555', marginTop: 5,textAlign:'center'}}>Enjoy FREE same-day & 1-day delivery,</Text>
          <Text style={{ fontSize: 16, color: '#555', marginTop: 5,textAlign:'center'}}>Prime video, ad-free music, and more</Text>
          <TouchableOpacity style={{backgroundColor:MD2Colors.grey100,borderRadius:20,width:150,alignSelf:'center',padding:10,top:5}}>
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
