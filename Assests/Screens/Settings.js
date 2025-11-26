import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { IconButton, MD2Colors,Divider} from 'react-native-paper';

export default function Settings({navigation}) {
  const [smsToggle, setSmsToggle] = useState(true);
  const [whatsappToggle, setWhatsappToggle] = useState(true);
  const [pipToggle, setPipToggle] = useState(true);

  return (
    <ScrollView style={{ flex: 1, backgroundColor:MD2Colors.grey100}}>
      <View style={{flexDirection:'row',gap:20,backgroundColor:'white',height:80,alignItems:'center',borderWidth:1,borderColor:MD2Colors.grey300}}>
          <IconButton icon={'arrow-left'} size={28} iconColor='black' style={{marginTop:20}} onPress={()=>navigation.goBack()}/>
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1e1e1e', marginTop:15,marginRight:20,right:20}}>SETTINGS</Text>
       </View>
      <Text style={{ fontSize:17, fontWeight: '600', color: '#8e8e93', marginTop:30,margin:10}}>
        ORDER RELATED MESSAGES
      </Text>
      <View style={{ backgroundColor: '#fff', padding: 12,marginBottom: 20,borderWidth:1,borderColor:MD2Colors.grey300}}>
        <Text style={{ color: '#666', fontSize: 16}}>
          Order related SMS cannot be disabled as they are critical to provide service
        </Text>
      </View>
      <Text style={{ fontSize: 17, fontWeight: '600', color: '#8e8e93', marginTop:10,margin:10}}>
        RECOMMENDATIONS & REMINDERS
      </Text>
        <View style={{ backgroundColor: '#fff', padding: 12,borderWidth:1,borderColor:MD2Colors.grey300,marginTop:20}}>
          <Text style={{ color: '#666', fontSize: 16}}>
           Keep this on to receive offer recommendations & timely reminders based on your interests
          </Text>
        </View>
    <View style={{ backgroundColor: '#fff', padding: 12,borderWidth:1,borderColor:MD2Colors.grey300,marginTop:20}}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e1e1e' }}>SMS</Text>
        <Switch
          value={smsToggle}
          onValueChange={() => setSmsToggle(!smsToggle)}
          trackColor={{ false: '#ccc', true: '#ffa600' }}
          thumbColor="#fff"
        />
      </View>
      <Divider style={{height:1,color:MD2Colors.grey300}}/>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom:10,marginTop:20}}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e1e1e' }}>WhatsApp</Text>
        <Switch
          value={whatsappToggle}
          onValueChange={() => setWhatsappToggle(!whatsappToggle)}
          trackColor={{ false: '#ccc', true: '#ffa600' }}
          thumbColor="#fff"
        />
      </View>
   </View>
      <Text style={{ fontSize: 17, fontWeight: '600', color: '#8e8e93', margin:10,marginTop:30}}>
        PICTURE IN PICTURE MODE
      </Text>
    <View style={{ backgroundColor: '#fff', padding: 12,borderWidth:1,borderColor:MD2Colors.grey300,marginTop:20}}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#1e1e1e' }}>Allow Picture in Picture Mode</Text>
        <Switch
          value={pipToggle}
          onValueChange={() => setPipToggle(!pipToggle)}
          trackColor={{ false: '#ccc', true: '#ffa600' }}
          thumbColor="#fff"
        />
      </View>
      <Divider style={{height:1,color:MD2Colors.grey300}}/>
      <Text style={{ color: '#666', fontSize: 14, marginTop:10}}>
        PIP mode allows you to live track your order in a small window pinned to one corner of your screen while you
        navigate to other apps or to the home screen.
      </Text>
     </View>
      <Text style={{ fontSize: 17, fontWeight: '600', color: '#8e8e93', marginTop:30,margin:10}}>
        ACCOUNT DELETION
      </Text>
     <View style={{ backgroundColor: '#fff', padding: 12,borderWidth:1,borderColor:MD2Colors.grey300,marginTop:10}}>
      <TouchableOpacity onPress={()=> navigation.navigate('Logoutpage')}>
        <Text style={{ color: '#f25c05', fontSize: 16, fontWeight: '600' }}>Delete Swiggy account</Text>
      </TouchableOpacity>
      </View>
    </ScrollView>
  );
}