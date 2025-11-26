import React,{useEffect} from'react';
import {View,Text, TouchableOpacity} from 'react-native';
import { ActivityIndicator,MD2Colors,IconButton, Divider} from 'react-native-paper';
export default Holdonpage=({navigation})=>{
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Transactionpage',{status:'success'});
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

    return(
       <View style={{flex: 1,backgroundColor:MD2Colors.white,padding:2,justifyContent: 'space-between'}}>
           <TouchableOpacity onPress={()=>navigation.goBack()}>
              <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:36}}>Payment Options</Text>
                <Text style={{fontSize:15,color:MD2Colors.grey400,marginTop:58,right:140}}>Total:30</Text>
              </View>
              <Divider />
            </TouchableOpacity>
            <View style={{flex: 1,justifyContent: 'center',alignItems: 'center'}}>
                <View style={{alighItems:'center',justifyContent:'center',backgroundColor:'transparent',padding:15}}>
                  <ActivityIndicator size={120} color="#FF4500" style={{backgroundColor:'transperent',borderRadius:80}} />
                </View>
                <Text style={{marginTop: 20,fontSize: 24,fontWeight: 'bold'}}>Hold On!</Text>
                <Text style={{fontSize: 16,color: 'gray',marginTop: 10,textAlign: 'center'}}>We are verifying your payment status.</Text>
            </View>
            <View style={{alignItems: 'center',marginBottom:100}}>
              <View style={{flexDirection:'row'}}>
                <Text style={{ fontWeight: 'bold', color: MD2Colors.black }}>Note: </Text>
                <Text style={{color:'grey'}}>Do not hit back button or close this</Text>
              </View> 
                <Text style={{color:'grey'}}>screen until the transaction is complete</Text>
            </View>
        </View>
    );
};