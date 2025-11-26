import React,{useState} from 'react';
import {View,Text,Image,ImageBackground,TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Card,Divider,Portal} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

export default function Pumamembership({navigation}) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const curveHeight =45; // Height of the concave curve for the image
  const cardHeight =400; // Height of the card
  const imageHeight = 240; // Image height inside the card
  const faqData = [
    {
      question: 'Offer Details',
      answer:
        '• Swiggy One/One Lite/One BLCK members can use the coupons to shop from PUMA and get extra 32% off at the Puma app and website.\n' +
        '• Extra 32% off is a combination of the sitewide discount and a unique coupon code.\n' +
        '• Extra 32% off is applicable on top of up to 50% off already available across the Puma app and website.\n' +
        '. Extra 32% off is Valid on purchase made using the above coupon code till 20th April.\n' +
        '. There is no minimum order value to avail the coupon.\n' +
        '. Coupons are valid for one-time purchase',
    },
    {
        question: 'How to Claim this Offer',
        answer:
           '. Swiggy One/One Lite/One BLCK members can get their extra 32% Off coupon from this Puma offer page by clicking on Reveal my Code.\n' +
           '. Click on Redeem Now or visit PUMA .com or PUMA App\n' +
           ' Choose the products of your choice and add them to your cart.\n' +
           ' Proceed to checkout and add your delivery details & use your unique vocher code in the Discount code section to avail offer',
    },
    {
        question:'FAQs',
        answer:
           ' . What is the eligibility criteria for this offer? \n' +
           'The offer is valid only for existing Swiggy One/One Lite/One BLCK members.The coupon is applicable on PUMA.com and PUMA App only and is applicable for products sitewide, however exclusions apply. \n' +
           ' . Can I claim an exchange for the products bought using the coupon code? \n' +
           'Yes, exchanging the products bought using the coupon code is allowed. Exchange will be given only for the value paid for by the customer.\n' +
           ' .Whom should I contact in case of queries or if I am not able to avail the offer? \n' +
           'In case of any issue please contact customercareindia@puma.com/ 1800 102 7862/ 080-3535 3535',
    },
  ];
  
return (
 <View style={{flex:1,backgroundColor:'white'}}>
   <ScrollView contentContainerStyle={{paddingBottom:200}}>
      <ImageBackground
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6T9RvhkZQplee-4IWcCr8NBjDeuqG5GizGA&s',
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
          <Image source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWbL2MPstbJVa8G8Kt7IzxNA2Fx_yJuqls8A&s'}}style={{width: '100%',height: '100%',position: 'absolute',top: 0,left: 0,right: 0,bottom: 0,borderRadius:10}}/>
          {/* Adding the inverted concave effect at the bottom */}
          <View style={{position: 'absolute',bottom:-15,left:-12,right:-12,height:50,backgroundColor: 'white',borderTopLeftRadius:curveHeight,borderTopRightRadius: curveHeight,zIndex: 2}}/>
        </View>
        <View style={{ padding:20,bottom:40}}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#222',textAlign:'center'}}>PUMA</Text>
          <Text style={{ fontSize: 17, color: '#222', marginTop: 5 ,fontWeight:'bold',textAlign:'center'}}>Get EXTRA 32% + up to 50% off</Text>
          <Text style={{ fontSize: 16, color: '#555', marginTop: 5,textAlign:'center'}}>on no mininimum order value</Text>
          <TouchableOpacity style={{backgroundColor:MD2Colors.grey100,borderRadius:20,width:150,alignSelf:'center',top:20,padding:10}}>
            <Text>valid till 20th April'25</Text>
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
