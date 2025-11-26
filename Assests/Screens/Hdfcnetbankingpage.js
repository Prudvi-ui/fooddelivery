import React, { useState } from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { IconButton, MD2Colors, Divider, TextInput,Card} from 'react-native-paper';
export default function Hdfcnetbankingpage(){
    const [form, setForm] = useState({
                phoneNumber: '',
    });
    const isFormValid =form.userid;
    const handleChange = (field, value) => {
        setForm(prev => ({
            ...prev,
            [field]: value,
        }));
    };
   return(
    <View style={{flex:1}}>
        <View style={{position: 'absolute',top:0,width: '100%',backgroundColor:MD2Colors.white,alignItems: 'center',paddingVertical: 15}}>
            <Image style={{alignSelf:'center',height:50,width:260,top:10}} source={{uri:'data:image/png;base64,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'}}/>
            <Text style={{textAlign:'center',fontSize:18,fontWeight:'400',top:10,margin:10}}>Pay through HDFC Bank NetBanking</Text>
        </View>
        <View style={{position: 'absolute',bottom:'9%',width: '100%',backgroundColor:MD2Colors.white,paddingVertical: 15}}>
            <Text style={{fontSize:18,fontWeight:'400',margin:15}}>Login to NetBanking</Text>
            <Text style={{marginLeft:15,fontWeight:'300'}}>Customer ID/ UserID</Text>
            <TextInput value={form.userid} onChangeText={value => handleChange('userid', value)} style={{width:'60%',marginLeft:15,borderRadius:5,height:45,backgroundColor:'white',borderWidth:1}}/>
            <Text style={{color:MD2Colors.blue500,top:8,marginLeft:17}}>Forgot Customer ID</Text>
            <TouchableOpacity style={{backgroundColor:MD2Colors.blue500,padding: 12,marginTop:15,width:"50%",marginLeft:18,borderRadius:5}} disabled={!isFormValid}>
                <Text style={{textAlign: 'center',color:'white',fontSize: 15,fontWeight: '800'}}>Continue</Text>
            </TouchableOpacity>
            <Card style={{margin:15,backgroundColor:MD2Colors.yellow100}}>
              <Card.Content>
                <Text>Please log in within 300 sec to finish your</Text>
                <Text>transcation at once. We'd hate for your session to</Text>
                <Text>time out!</Text>
              </Card.Content>
            </Card>
            <Card style={{margin:15,backgroundColor:MD2Colors.blue50}}>
              <Card.Content>
                <Text>Dear Customer,</Text>
                <Text>Welcome to the new login page of HDFC Bank</Text>
                <Text>NetBanking.</Text>
                <Text>Its lighter look and feel is designed to give you the</Text>
                <Text>best possible user experience. Please continue to</Text>
                <Text>login using your customer ID and password</Text>
              </Card.Content>
            </Card>
            <Image style={{top:15,height:40,width:75}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2LuinLXaFObiP4eX-LBfHpMhKxTDdEcxqfk9e8C8yRZ2WDspqtx7SeDT7M75aWF6HgMw&usqp=CAU'}}/>
            <Text style={{margin:10,marginTop:15}}>Your security is of utmost importance</Text>
            <Text style={{margin:10,color:MD2Colors.blue500,bottom:15}}>Know more...</Text>
            <View style={{backgroundColor:'navy',flexDirection:'row',padding:5,top:60}}>
               <Text style={{color:'white'}}> Copyright HDFC Bank Ltd.</Text>
               <Text style={{color:'white'}}>Terms and Conditions</Text>
              <Text style={{color:'white'}}>Privacy Policy</Text>
           </View> 
        </View>
      
    </View>
   )
};