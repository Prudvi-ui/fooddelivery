import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Image } from 'react-native';
import { IconButton, MD2Colors, Divider, TextInput, Checkbox, Provider,Portal} from 'react-native-paper';
export default function Newupiadd({navigation}){
    const [form, setForm] = useState({
        upi: '',
      });
   const [checked, setChecked] = useState(false);
   const isFormValid =form.upi&&checked;
   const handleChange = (field, value) => {
        setForm(prev => ({
          ...prev,
          [field]: value,
        }));
    };
    const handleProceed = () => {
        Alert.alert('Success', 'UPI added successfully');
    };
    
   return(
    <View style={{ flex: 1, backgroundColor: MD2Colors.white,gap:10}}>
      <TouchableOpacity onPress={()=>navigation.goBack()}>
        <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
           <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35 }}/>
           <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 36 }}>Add new UPI ID</Text>
           <Text style={{ fontSize: 15, color: MD2Colors.grey400, marginTop: 58, right: 120 }}>Total: 30</Text>
        </View>
        <Divider />
      </TouchableOpacity>
        <TextInput label="Enter your UPI ID" mode="outlined" value={form.upi} onChangeText={value => handleChange('upi', value)} style={{ marginBottom: 15, margin: 10 }} outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange500}/>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10}}>
            <Checkbox status={checked ? 'checked' : 'unchecked'} onPress={() => setChecked(!checked)}/>
            <Text style={{ color: MD2Colors.grey600, fontSize: 16 }}>Save VPA for future use in Swiggy apps</Text>
        </View>
        <TouchableOpacity style={{backgroundColor: isFormValid ? '#4CAF50' : MD2Colors.grey300,margin: 10,padding: 15,borderRadius: 10,marginTop:15}} onPress={handleProceed} disabled={!isFormValid}>
            <Text style={{textAlign: 'center',color: isFormValid ? 'white' : MD2Colors.grey500,fontSize: 15,fontWeight: '800'}}>Verify and Pay</Text>
        </TouchableOpacity>
        <View style={{color:MD2Colors.grey300,flexDirection:'row',gap:10,marginLeft:80}}>
           <Image style={{height:40,width:40,borderRadius:30}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkz9e6hl3cWOIN9_WOinI1SbmH9ToiVYFJS8PKHY2xbvE0GEpd1fuLg03BY4WO1WRxjiw&usqp=CAU'}}/>
           <Image style={{height:40,width:40,borderRadius:30}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnIcX2VwUOR9LBzeZU658KTOA7o9GsxLfLO2lG-uhLrr0XLu131BNwHwXQFIlFvwBvFWY&usqp=CAU'}}/>
           <Image style={{height:40,width:40,borderRadius:30}} source={{uri:'https://cdn.iconscout.com/icon/free/png-256/free-phonepe-logo-icon-download-in-svg-png-gif-file-formats--payment-app-application-indian-companies-pack-logos-icons-2249157.png'}}/>
           <Image style={{height:40,width:40,borderRadius:30}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf3v_vgIRC22x1i2Eo1QWY3mMQsgI6s8KjodhNcS6ByLBof8gcLO9xUMqu2jQPNVPEQQ&usqp=CAU'}}/>
           <Image style={{height:40,width:40,borderRadius:30}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4A4PhwigjhKAmjbV5syl28zsQTXO7QxuzUDqH8XntYKTtRkG5x_0b7wCBdUjhCbSgVK0&usqp=CAU'}}/>
        </View>
        <Image style={{height:30,width:90,marginTop:450,alignSelf:'center'}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFVLsmbT9UxtjWw3Uv7PjKat8ZeUWSYJ2BdhrnH3B7L2RwRcj9NHPo069qapcdad_jba8&usqp=CAU'}}/>
    </View>
   )
};