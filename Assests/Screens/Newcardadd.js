import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { IconButton, MD2Colors, Divider, TextInput, Checkbox, Provider,Portal} from 'react-native-paper';
export default function Newcaradd({navigation}) {
  const [form, setForm] = useState({
    cardNumber: '',
    validThrough: '',
    cvv: '',
    name: '',
    nickname: '',
  });
  const [showInfo, setShowInfo] = useState(false);
  const [checked, setChecked] = useState(false);
  const [visible, setVisible] = useState(true);
  const isFormValid =form.cardNumber &&form.validThrough &&form.cvv &&form.name &&form.nickname &&checked;
  const handleChange = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleProceed = () => {
    Alert.alert('Success', 'Card added successfully');
  };

  return (
    <Provider>
    <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
     <TouchableOpacity onPress={()=>navigation.goBack()}>
      <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
        <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35 }} />
        <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 36 }}>Add New Card</Text>
        <Text style={{ fontSize: 15, color: MD2Colors.grey400, marginTop: 58, right: 120 }}>Total: 30</Text>
      </View>
      <Divider />
     </TouchableOpacity>
      <TextInput label="Card Number" mode="outlined" value={form.cardNumber} onChangeText={value => handleChange('cardNumber', value)} keyboardType="phone-pad" style={{ marginBottom: 15, margin: 10 }} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
      <View style={{ flexDirection: 'row' }}>
        <TextInput label="Valid Through (MM/YY)" mode="outlined" value={form.validThrough} onChangeText={value => handleChange('validThrough', value)} keyboardType="phone-pad" style={{ marginBottom: 15, margin: 10, width: '65%'  }} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange800}/>
        <TextInput label="CVV" mode="outlined" value={form.cvv} onChangeText={value => handleChange('cvv', value)} keyboardType="phone-pad" style={{ marginBottom: 15, margin: 10, width: '25%'}}outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
      </View>
      <TextInput label="Name on Card" mode="outlined" value={form.name} onChangeText={value => handleChange('name', value)} style={{ marginBottom: 15, margin: 10 }} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
      <TextInput label="Card Nickname (for easy identification)" mode="outlined" value={form.nickname} onChangeText={value => handleChange('nickname', value)} style={{ marginBottom: 15, margin: 10 }} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10}}>
        <Checkbox status={checked ? 'checked' : 'unchecked'} onPress={() => setChecked(!checked)}/>
        <Text style={{ color: MD2Colors.grey600, fontSize: 16 }}>Secure this card. </Text>
        <TouchableOpacity onPress={()=>setShowInfo(!showInfo)}>
          <Text style={{ color: 'black', textDecorationLine: 'underline', fontWeight: '800' }}>Why is it important?</Text>
        </TouchableOpacity>
        <Portal>
          {showInfo && visible && (
            <View style={{position: 'absolute',bottom:0,left:0,right:0,backgroundColor: 'white',padding: 15,borderRadius:25,elevation: 5,shadowColor: '#000',shadowOpacity: 0.2,shadowRadius: 5}}>
              <View style={{flexDirection:'row'}}>
                <Text style={{fontSize:25,fontWeight:'bold'}}>Save your card as per RBI guidelines</Text>
                <IconButton icon="close" size={20} iconColor={MD2Colors.grey500} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200,right:40}} onPress={() => setVisible(false)}/> 
              </View>
              <Text style={{color:MD2Colors.grey800,top:10}}>This will enable a samless payment experience</Text>
              <View style={{flexDirection:'row',marginTop:40,}}>
                <IconButton icon="credit-card-multiple-outline" size={20} iconColor={MD2Colors.blue500} style={{ backgroundColor: MD2Colors.grey200}}/> 
                <Text style={{fontSize:18,fontWeight:'600',top:10,marginLeft:15}}>No need to enter your card details</Text>
              </View>
              <Text style={{fontSize:18,fontWeight:'600',marginBottom:30,bottom:15,marginLeft:60}}>every time</Text>
              <View style={{flexDirection:'row',bottom:15}}>
                <IconButton icon="lock-open-check" size={20} iconColor={MD2Colors.green500} style={{ backgroundColor: MD2Colors.grey200}}/> 
                <Text style={{fontSize:18,fontWeight:'600',top:10,marginLeft:15}}>Upgraded payment security</Text>
              </View>
              <View style={{flexDirection:'row',marginTop:10}}>
                <IconButton icon="alpha-s-circle" size={20} iconColor={MD2Colors.orange500} style={{ backgroundColor: MD2Colors.grey200}}/> 
                <Text style={{fontSize:18,fontWeight:'600',top:10,marginLeft:15}}>You can delete your saved card from</Text>
              </View>
              <Text style={{fontSize:18,fontWeight:'600',marginBottom:30,bottom:15,marginLeft:60}}>account section at any time</Text>
              <TouchableOpacity style={{margin:10,backgroundColor:'#00ab41',padding:15,borderRadius:15}}>
                <Text style={{textAlign:'center',color:'white',fontSize:20,fontWeight:'800'}}>Got It</Text>
              </TouchableOpacity>
            </View>
          )}
        </Portal>
        </View>
      </View>
       <TouchableOpacity style={{backgroundColor: isFormValid ? '#4CAF50' : MD2Colors.grey300,margin: 10,padding: 15,borderRadius: 10,marginBottom:50}} onPress={handleProceed} disabled={!isFormValid}>
        <Text style={{textAlign: 'center',color: isFormValid ? 'white' : MD2Colors.grey500,fontSize: 15,fontWeight: '800'}}>Proceed</Text>
      </TouchableOpacity>
    </Provider>
  );
}
