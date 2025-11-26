import React,{useState} from 'react';
import { View, Text,Image, ScrollView,StatusBar, TouchableOpacity } from 'react-native';
import { IconButton, MD2Colors,TextInput} from 'react-native-paper';

export default function Foodtrain({navigation}) {
    const [pnrNumber, setPnrNumber] = useState('');
    
  return (
    <ScrollView style={{ flex: 1, backgroundColor:MD2Colors.grey200}}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9f8fd" />

      {/* Header */}
      <View style={{marginTop:10,backgroundColor:'#fceabf'}}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',marginTop:20}}>
          <IconButton icon={'arrow-left'} size={26} iconColor='black'onPress={()=> navigation.goBack()}/>
          <TouchableOpacity onPress={()=>navigation.navigate('Irctcfaqs')}>
            <Text style={{ fontSize: 17, fontWeight: 'bold',marginRight:20,textDecorationLine:'underline'}}>FAQ</Text>
          </TouchableOpacity>
        </View>
        <View style={{ alignItems: 'center',bottom:45}}>
          <Text style={{ fontSize:28, color: '#b79b86' }}>भारतीय रेल</Text>
          <Text style={{ fontSize:30, fontWeight: 'bold', color: '#b79b86' }}>INDIAN RAILWAYS</Text>
        </View>
        <View style={{ alignItems: 'center',bottom:25}}>
          <Image
            source={require('../Images/train.jpg')}
            style={{ width:'410', height: 180}}
          />
        </View>
      </View>
      <View style={{ backgroundColor: '#fff', margin: 8, borderRadius: 16, padding:25,marginTop:15,bottom:50}}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 17, fontWeight: 'bold' }}>Journey details</Text>
          <Text style={{ fontSize: 15 }}>Authorised <Text style={{ fontWeight: 'bold', color: '#0057e7' }}>IRCTC</Text> Partner</Text>
        </View>
        <TextInput label="Enter PNR Number" mode="outlined" value={pnrNumber} onChangeText={setPnrNumber} keyboardType="phone-pad" style={{width: '100%',marginBottom:15}}outlineColor={MD2Colors.grey500} activeOutlineColor={MD2Colors.orange800}/>
        <View style={{backgroundColor:MD2Colors.grey200,padding:5,borderBottomLeftRadius:10,borderBottomRightRadius:10,bottom:15}}>
        <Text style={{ fontSize: 12, color: '#555', marginTop:10}}>
          PNR is needed to deliver to your seat
        </Text>
        </View>
      </View>

      {/* Features */}
      <View style={{ padding: 16,marginBottom:10,bottom:30}}>
        <Text style={{ fontSize:25,color:MD2Colors.grey600}}>Meals, Thalis, Biryani & more</Text> 
        <Text style={{fontSize:32,fontWeight:'bold'}}>delivered to your seat!</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop:35}}>
          <Image
            source={{uri:'https://st1.techlusive.in/wp-content/uploads/2022/07/swiggy-1.jpg'}}
            style={{ width: 50, height: 50,borderRadius:30}}
          />
          <Text style={{ marginLeft: 12, fontSize:18}}>
            Guaranteed delivery, or full{'\n'}refund!
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop:38}}>
          <Image
            source={{uri:'https://static.vecteezy.com/system/resources/previews/024/446/310/non_2x/map-pointer-with-railroad-icon-in-brown-and-yellow-color-vector.jpg'}}
            style={{ width: 50, height: 50,borderRadius:30}}
          />
          <Text style={{ marginLeft: 12, fontSize:18}}>
            We track your train, to ensure{'\n'}food is served hot & on time.
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop:38}}>
          <Image
            source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPqoopQ5jBPiTk5vizpNndyoBE1_Em2292uuqiWZBdBfwUfTadgILYBdcaSgp9edgkJUw&usqp=CAU'}}
            style={{ width: 50, height: 50,borderRadius:30}}
          />
          <Text style={{ marginLeft: 12, fontSize:18}}>
            Change in plans? Free order{'\n'}cancellation
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop:38}}>
          <Image
            source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaSDgeESV3JsZVHqfTxzBnW5ucuLnxWURGaQ&s'}}
            style={{ width: 50, height: 50,borderRadius:30}}
          />
          <Text style={{ marginLeft: 12, fontSize:18}}>
            Enjoy food from top brands{'\n'}around the station
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}