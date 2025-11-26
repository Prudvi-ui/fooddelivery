import React, { useState } from 'react';
import { View, Text,TouchableOpacity, Image } from 'react-native';
import { IconButton, MD2Colors,TextInput } from 'react-native-paper';

export default function Redeemnowpage({navigation}) {
  const [coupon, setCoupon] = useState('');

  const applyCoupon = () => {
    if (coupon.trim()) {
      alert(`Coupon applied: ${coupon}`);
    } else {
      alert('Please enter a coupon code.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: MD2Colors.white}}>
      <TouchableOpacity onPress={()=>navigation.goBack()}>
        <View style={{position: 'relative'}}>
          <Image style={{ width: '100%', height: 385,}} source={require('../Images/swiggyredeem.jpg')}/>
          <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{ position: 'absolute',marginTop:50,marginRight:25}} />
        </View>
      </TouchableOpacity>
        <Text style={{ fontSize: 25, fontWeight: 'bold', marginTop:30,padding:10}}>Have a Coupon Code?</Text>
        <Text style={{ fontSize: 16,color: '#555',bottom:15,padding:10,}}>Redeem your Swiggy One, One BLCK, or One Lite coupons here to activate your membership now!</Text>
        <TextInput label="Enter coupon code" mode="outlined" value={coupon} onChangeText={setCoupon} style={{fontSize: 16,marginBottom: 20,margin:10}} keyboardType="phone-pad" outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange700}/>
        <TouchableOpacity onPress={applyCoupon} style={{backgroundColor:MD2Colors.grey200,padding: 15,borderRadius: 10,alignItems: 'center',margin:10}}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color:MD2Colors.black}}>Apply Coupon</Text>
        </TouchableOpacity>
      <Text style={{ fontSize: 12, color:MD2Colors.grey700, marginTop:110,padding:5,margin:10}}>Certain membership benefits are offered in select cities only. Please read the FAQs, Terms & Conditions before redeeming your coupon.</Text>
      <View style={{ flexDirection: 'row',gap:25,margin:10,bottom:10,left:3}}>
        <TouchableOpacity onPress={()=>navigation.navigate('Faqpage')}>
          <Text style={{ color: '#ff5500', fontWeight: 'bold',textDecorationLine:'underline',fontSize:16}}>FAQs</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>navigation.navigate('Conditionsredeem')}>
          <Text style={{ color: '#ff5500', fontWeight: 'bold',textDecorationLine:'underline',fontSize:16}}>TERMS & CONDITIONS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}