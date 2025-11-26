import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image} from 'react-native';
import { MD2Colors, RadioButton,IconButton} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Accountstatements({navigation}) {
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('');
  const [showDurationOptions, setShowDurationOptions] = useState(false);
  const [showCategoryOptions, setShowCategoryOptions] = useState(false);

  const durationOptions = [
    { label: 'Current Month', value: 'month' },
    { label: 'Last Month', value: '1month' },
    { label: 'Last 3 Months', value: '3months' },
    { label: 'Custom', value: 'custom' },
  ];

  const categoryOptions = [
    { label: 'Food', value: 'food' },
    { label: 'Instamart', value: 'instamart' },
  ];

  return (
    <ScrollView style={{ padding: 20, backgroundColor: '#fff' }}>
       <TouchableOpacity onPress={()=>navigation.goBack()}>
            <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{marginTop:10,backgroundColor:MD2Colors.grey100}}/>
        </TouchableOpacity>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between',margin:10,bottom:40}}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'black' }}>
            Account{'\n'}Statements
          </Text>
          <Text style={{ fontSize: 15, color: MD2Colors.grey500, marginTop: 5 }}>
            Invoices for reimbursements{'\n'}or record-keeping
          </Text>
        </View>
        <Image
          source={{
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj4TrcGXgZ1TM3LuESJXRTLz0xZzfqEQDabuhElV-2JT1bVz53n4wCcmplrpIQ6ma85kw&usqp=CAU',
          }}
          style={{
            width: 150, 
            height: 250, 
            borderRadius: 12, 
          }}
        />
      </View>
      <View style={{ marginBottom: 20 ,bottom:40}}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 12,
            padding: 15,
            backgroundColor: '#f9f9f9',
          }}
          onPress={() => setShowDurationOptions((prev) => !prev)}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Select Duration</Text>
          <Icon name={showDurationOptions ? 'expand-less' : 'expand-more'} size={24} />
        </TouchableOpacity>
        {showDurationOptions &&
          durationOptions.map((opt) => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 5,
                justifyContent: 'space-between',
                margin: 10,
              }}
              key={opt.value}
            >
              <Text style={{ fontSize: 16 }}>{opt.label}</Text>
              <RadioButton
                value={opt.value}
                status={duration === opt.value ? 'checked' : 'unchecked'}
                onPress={() => setDuration(opt.value)}
                color="orange"
              />
            </View>
          ))}
      </View>
      <View style={{ marginBottom: 20,bottom:40}}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 12,
            padding: 15,
            backgroundColor: '#f9f9f9',
          }}
          onPress={() => setShowCategoryOptions((prev) => !prev)}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Select Category</Text>
          <Icon name={showCategoryOptions ? 'expand-less' : 'expand-more'} size={24} />
        </TouchableOpacity>
        {showCategoryOptions &&
          categoryOptions.map((opt) => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 5,
                justifyContent: 'space-between',
                margin: 10,
              }}
              key={opt.value}
            >
              <Text style={{ fontSize: 16 }}>{opt.label}</Text>
              <RadioButton
                value={opt.value}
                status={category === opt.value ? 'checked' : 'unchecked'}
                onPress={() => setCategory(opt.value)}
                color="orange"
              />
            </View>
          ))}
      </View>
      <TouchableOpacity
        style={{
          backgroundColor: duration && category ? MD2Colors.orange500 : MD2Colors.grey500,
          paddingVertical: 15,
          borderRadius: 12,
          alignItems: 'center',
          marginBottom: 20,
          bottom:20
        }}
        disabled={!(duration && category)}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#fff' }}>Get Report</Text>
      </TouchableOpacity>
      <Text style={{ fontSize: 14, color: 'gray',bottom:30}}>
        You will receive your requested invoices at{' '}
        <Text style={{ fontWeight: 'bold' }}>JohnDoe@gmail.com</Text>
      </Text>
      <TouchableOpacity onPress={()=> navigation.navigate('Faqs')}>
      <Text style={{ marginTop: 15, fontSize: 14, color: 'orange', fontWeight: 'bold' }}>
        How account statements works?
      </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
