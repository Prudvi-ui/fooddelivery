import React, { useState,useEffect} from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { IconButton, MD2Colors, Provider, Portal,Divider} from 'react-native-paper';

export default function Transactionpage({route,navigation}) {
  const [isTransactionSuccessful, setIsTransactionSuccessful] = useState(
    route?.params?.status === 'success'
  );  
  const [visible, setVisible] = useState(true); // Control modal visibility

  useEffect(() => {
    if (isTransactionSuccessful) {
      console.log('Transaction Success modal is visible');
    } else {
      console.log('Transaction Success modal is hidden');
    }
  }, [isTransactionSuccessful]); 
  return (
    <Provider>
      <View style={{ flex: 1, backgroundColor: MD2Colors.grey200 }}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
         <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
           <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
           <Text style={{fontSize:18,fontWeight:'500',marginTop:36}}>Payment Options</Text>
           <Text style={{fontSize:15,color:MD2Colors.grey400,marginTop:58,right:140}}>Total:30</Text>
          </View>
          <Divider />
        </TouchableOpacity>
         {/* Transaction Modal - Failure */}
         {!isTransactionSuccessful && visible && (
          <Portal>
            <View style={{position: 'absolute',bottom: 0,left: 0,right: 0,backgroundColor: MD2Colors.white,paddingVertical: 15,borderTopLeftRadius: 15,borderTopRightRadius: 15,zIndex: 999,elevation: 10}}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 15, color: 'grey', margin: 10, left: 10 }}>PAYMENT OF 30 FOR 1 ITEM</Text>
                <IconButton icon="close" size={24} iconColor={MD2Colors.grey500} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200 }} onPress={() => setVisible(false)}/>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <IconButton icon="close" size={22} iconColor="white" style={{backgroundColor: MD2Colors.red500,borderWidth: 1,borderColor: MD2Colors.grey200,borderRadius: 15,marginBottom: 10}}/>
                <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Transaction Failed</Text>
              </View>
              <Text style={{ color: 'grey', marginLeft: 40 }}>Any amount deducted will be refunded within 2-4 days. How would you like to proceed?</Text>
              <TouchableOpacity style={{width: '90%',margin: 20,backgroundColor: '#FD5602',borderRadius: 15,padding: 15,alignSelf: 'center'}} onPress={()=>navigation.navigate('Paymentbuyone')}>
                <Text style={{ fontSize: 17, fontWeight: 'bold', color: 'white', textAlign: 'center' }}>Try other Payment Methods</Text>
              </TouchableOpacity>
            </View>
          </Portal>
        )}

        {/* Transaction Modal - Success */}
        {isTransactionSuccessful && visible && (
          <Portal>
            <View style={{position: 'absolute',bottom: 0,left: 0,right: 0,backgroundColor: MD2Colors.white,paddingVertical: 15,borderTopLeftRadius: 15,borderTopRightRadius: 15,zIndex: 999,elevation: 10}}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 15, color: 'grey', margin: 10, left: 10 }}>PAYMENT OF 30 FOR 1 ITEM</Text>
                <IconButton icon="close" size={24} iconColor={MD2Colors.grey500} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200 }} onPress={() => setVisible(false)}/>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <IconButton icon="check-circle" size={22} iconColor="white" style={{backgroundColor: MD2Colors.green500,borderWidth: 1,borderColor: MD2Colors.grey200,borderRadius: 15,marginBottom: 10}}/>
                <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Transaction Successful</Text>
              </View>
              <Text style={{ color: 'grey', marginLeft: 40 }}>Your payment was successfully processed! Thank you for your transaction.</Text>
              <TouchableOpacity style={{width: '90%',margin: 20,backgroundColor: '#3B9F4B',borderRadius: 15,padding: 15,alignSelf: 'center'}} onPress={() => setVisible(false)}>
                <Text style={{ fontSize: 17, fontWeight: 'bold', color: 'white', textAlign: 'center' }}>Done</Text>
              </TouchableOpacity>
            </View>
          </Portal>
        )}
      </View>
    </Provider>
  );
}
