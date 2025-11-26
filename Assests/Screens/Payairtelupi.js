import React from 'react';
import { View, Text, TouchableOpacity,Alert,Image} from 'react-native';
import { IconButton, MD2Colors, Card,Divider} from 'react-native-paper';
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
            <View style={{flexDirection: 'row', height: 100}}>
                <IconButton icon="arrow-left" size={26}  style={{ marginTop: 40,borderWidth:1,borderColor:MD2Colors.grey300,backgroundColor:'white',left:10}} onPress={handleBackPress}/>
                <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 36,color:MD2Colors.black,top:10,marginLeft:100}}>enter amount</Text>
            </View>
            <Card style={{margin:8,backgroundColor:MD2Colors.white,borderRadius:10,height:205}}>
                <View style={{flexDirection:'row',marginBottom:15,bottom:15,marginRight:15,right:15,margin:10}}>
                  <IconButton icon="alpha-s-circle" size={35} iconColor={MD2Colors.grey300} style={{marginBottom:20,bottom:2,margin:10}}/>
                  <Text style={{fontSize:15,fontWeight:'500',top:15,right:12}}>Swiggy Ltd</Text>
                </View>
                <Text style={{fontSize:13,bottom:70,marginLeft:45}}>UPI ID:swiggyupi@axb</Text>
                <Divider style={{height:1,marginBottom:15,bottom:50}}/>
                <View style={{marginBottom:20,bottom:50,flexDirection:'row'}}>
                   <IconButton icon="currency-rupee" size={35} iconColor={MD2Colors.grey300} style={{marginBottom:20,bottom:20,right:10}}/>
                   <Text style={{ fontSize:20, fontWeight: 'bold',right:10}}>₹30</Text>
                </View>
                <Text style={{fontSize:12,backgroundColor:MD2Colors.grey300,textAlign:'center',width:395,paddingVertical:15,bottom:80}}>Pay for Intent</Text>
            </Card>
             <TouchableOpacity style={{padding:10,justifyContent: 'center',alignItems: 'center',backgroundColor:MD2Colors.black,marginTop:350,margin:10,borderRadius:10}} onPress={()=>navigation.navigate('Holdonpage')}>
                <Text style={{textAlign: 'center',color: MD2Colors.white,fontWeight: '500',fontSize: 18}}>PROCEED TO PAY</Text>
            </TouchableOpacity>
            <Image style={{height:30,width:90,marginTop:30,alignSelf:'center'}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFVLsmbT9UxtjWw3Uv7PjKat8ZeUWSYJ2BdhrnH3B7L2RwRcj9NHPo069qapcdad_jba8&usqp=CAU'}}/>
            
        </View>
    )
};