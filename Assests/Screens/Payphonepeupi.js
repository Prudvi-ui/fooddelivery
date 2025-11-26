import React from 'react';
import { View, Text, TouchableOpacity,Alert,TextInput} from 'react-native';
import { IconButton, MD2Colors, Card} from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function Payphonepeupi({navigation}){
 
    const handleBackPress = () => {
        Alert.alert(
          'Confirm Payment',
          'Do you want to proceed with the payment?',
          [
            {
                text: 'Yes',
                onPress: () => console.log('User chose to continue'),
              },
            {
              text: 'No',
              onPress: () =>navigation.navigate("Holdonpagefailed"),
              style: 'cancel',
            },
          ],
        );
      };
      
    return(
        <View style={{flex:1,backgroundColor:MD2Colors.grey200}}>
            <View style={{ backgroundColor: MD2Colors.purple600, flexDirection: 'row', height: 100 }}>
                <IconButton icon="arrow-left" size={28} iconColor={MD2Colors.white} style={{ marginTop: 35 }} onPress={handleBackPress}/>
                <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 36,color:MD2Colors.white,top:10}}>Pay</Text>
                <IconButton icon="help-circle-outline" size={28} iconColor={MD2Colors.white} style={{ marginTop: 35 ,marginLeft:270}} />
            </View>
            <Card style={{margin:8,backgroundColor:MD2Colors.white,padding:16}}>
                <View style={{flexDirection:'row',marginBottom:15,bottom:15,marginRight:15,right:15}}>
                  <IconButton icon="alpha-s-circle" size={35} iconColor={'violet'} style={{marginBottom:20,bottom:12}}/>
                  <Text style={{fontSize:15,fontWeight:'300'}}>SWIGGY</Text>
                </View>
                <View style={{backgroundColor:MD2Colors.grey100,borderRadius:5,padding:13,width:360,bottom:50}}>
                   <Text style={{ fontSize:20, fontWeight: '500' }}>₹30</Text>
                </View>
                <TextInput placeholder='Add a message(optional)' style={{borderWidth:1,borderColor:MD2Colors.grey300,padding:20,borderRadius:5,marginBottom:10,bottom:30}}/>
                <Text style={{fontSize:12}}>On tapping Pay, money will be deducted from the selected payment mode.</Text>
            </Card>
             <TouchableOpacity style={{padding:15,justifyContent: 'center',alignItems: 'center',backgroundColor:MD2Colors.purple600,marginTop:420}} onPress={()=>navigation.navigate('Holdonpage')}>
                <Text style={{textAlign: 'center',color: MD2Colors.white,fontWeight: '500',fontSize: 18}}>PROCEED TO PAY</Text>
            </TouchableOpacity>
        </View>
    )
};