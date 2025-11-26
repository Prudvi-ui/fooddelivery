import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, ScrollView } from 'react-native';
import { IconButton, MD2Colors, Divider, TextInput, RadioButton } from 'react-native-paper';

export default function Icicinetbankingpage() {
  const [selectedId, setSelectedId] = useState();
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const [form, setForm] = useState({
    phoneNumber: '',
    countrycode: '',
    userid:'',
  });

  const isFormValid = form.countrycode && form.phoneNumber&& form.userid;

  const handleChange = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const countryCodes = [
    "1", "7", "20", "27", "30", "31", "32", "33", "34", "36", "39",
    "40", "41", "43", "44", "45", "46", "47", "48", "49",
    "51", "52", "53", "54", "55", "56", "57", "58",
    "60", "61", "62", "63", "64", "65", "66",
    "81", "82", "84", "86",
    "90", "91", "92", "93", "94", "95", "96", "98",
    "211", "212", "213", "216", "218", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229",
    "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "248", "249",
    "250", "251", "252", "253", "254", "255", "256", "257", "258", "260", "261", "262", "263", "264", "265", "266", "267", "268", "269",
    "290", "291", "297", "298", "299",
    "350", "351", "352", "353", "354", "355", "356", "357", "358", "359",
    "370", "371", "372", "373", "374", "375", "376", "377", "378", "379",
    "380", "381", "382", "383", "385", "386", "387", "389",
    "420", "421", "423",
    "500", "501", "502", "503", "504", "505", "506", "507", "508", "509",
    "590", "591", "592", "593", "594", "595", "596", "597", "598", "599",
    "670", "672", "673", "674", "675", "676", "677", "678", "679", "680", "681", "682", "683", "685", "686", "687", "688", "689",
    "690", "691", "692",
    "850", "852", "853", "855", "856",
    "880", "886",
    "960", "961", "962", "963", "964", "965", "966", "967", "968", "970", "971", "972", "973", "974", "975", "976", "977", "992", "993", "994", "995", "996", "998"
  ];
  
  return (
    <View style={{ flex: 1 }}>
     <ScrollView>
      <View style={{ position: 'absolute', top: 0, width: '100%', backgroundColor: MD2Colors.white, alignItems: 'center', paddingVertical: 15 }}>
        <Image style={{ alignSelf: 'center', height: 50, width: 260, top: 10 }} source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSN3SRJBeklepdfXTKhvC2ss4MWqYaJOUBBGLad554Y4nVN7SI2lxjp11E9dloO1QDJsg&usqp=CAU'}}/>
      </View>
      <View style={{ marginTop: 100 }}>
        <Text style={{ color: MD2Colors.orange300, margin: 10, fontSize: 18, fontWeight: '500' }}>Payment through ICICI Bank</Text>
        <View style={{ flexDirection: 'row', margin: 10 }}>
          <RadioButton value="savings" status={selectedId === 'savings' ? 'checked' : 'unchecked'} onPress={() => setSelectedId('savings')} />
          <Text style={{ color: MD2Colors.grey500, top: 5 }}>ICICI Bank Savings A/c / Pockets Wallet</Text>
        </View>
        <View style={{ flexDirection: 'row', margin: 10 }}>
          <RadioButton value="corporate" status={selectedId === 'corporate' ? 'checked' : 'unchecked'} onPress={() => setSelectedId('corporate')} />
          <Text style={{ color: MD2Colors.grey500, top: 5 }}>ICICI Bank Corporate A/c</Text>
        </View>
        <Text style={{ margin: 10, fontSize: 12, fontWeight: '600' }}>Registered Mobile Number</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => setShowCountryPicker(true)} style={{width: '30%',marginLeft: 15,borderRadius: 5,height: 45,backgroundColor: 'white',borderWidth: 1,flexDirection: 'row',alignItems: 'center',paddingHorizontal: 10,justifyContent: 'space-between',borderColor:'grey'}}>
            <Text >{form.countrycode}</Text>
            <IconButton icon="chevron-down" size={20} onPress={() => setShowCountryPicker(true)} />
          </TouchableOpacity>
          <TextInput value={form.phoneNumber} onChangeText={value => handleChange('phoneNumber', value)} style={{ width: '60%', marginLeft: 15, borderRadius: 5, height: 45, backgroundColor: 'white', borderWidth: 1,borderColor:'grey'}} keyboardType="phone-pad" right={<TextInput.Icon icon="arrow-right" color={MD2Colors.orange500} />}/>
        </View>
        <Modal visible={showCountryPicker} transparent animationType="slide">
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000088' }}>
            <View style={{ backgroundColor: 'white', padding: 20, borderRadius:15, height: '80%',bottom:'3%'}}>
              <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10 }}>Select Country Code</Text>
              <ScrollView>
                <RadioButton.Group onValueChange={value => {
                  handleChange('countrycode', value);
                  setShowCountryPicker(false);
                }} value={form.countrycode}>
                  {countryCodes.map(code => (
                    <View key={code} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                      <RadioButton value={code} />
                      <Text style={{ fontSize: 16 }}>{code}</Text>
                    </View>
                  ))}
                </RadioButton.Group>
              </ScrollView>
            </View>
          </View>
        </Modal>
        <View style={{flexDirection:'row',justifyContent:'center',Margintop:10,alignItems:'center',top:15}}>
            <Divider style={{ flex: 1,height:1}} />
             <Text style={{color:'grey',marginHorizontal:10}}>or</Text>
             <Divider style={{ flex: 1,height:1}}/>
        </View>
        <Text style={{ margin: 10, fontSize: 12, fontWeight: '600',marginTop:40}}>User ID</Text>
        <TextInput value={form.userid} onChangeText={value => handleChange('userid', value)} style={{width:'85%',marginLeft: 15, borderRadius: 5, height: 45, backgroundColor: 'white', borderWidth: 1,borderColor:'grey'}} keyboardType="phone-pad" right={<TextInput.Icon icon="arrow-right" color={MD2Colors.orange500} />}/>
        <Text style={{fontSize:10,color:MD2Colors.orange500,textAlign:'right',fontWeight:'500',marginRight:60}}>Get User ID</Text>
        <Text style={{color:'grey',marginTop:150,fontSize:12,marginLeft:20}}>Payments mage through this facility cannot be stopped or modified</Text>
      </View>
      <View style={{position: 'absolute',bottom:-100,height:100,width: '100%',backgroundColor:MD2Colors.white,paddingVertical: 15}}/>
      
    </ScrollView>
    </View>
  );
}
