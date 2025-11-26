import React,{useState} from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image,Alert} from 'react-native';
import { IconButton, MD2Colors, Divider, Provider,Portal} from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Paymentsmode({ navigation }) {
    const [showInfo, setShowInfo] = useState(false);
    const [visible, setVisible] = useState(true);
    const [close1,setClose1] = useState(true);
    const [close2,setClose2] =useState(true);
    const [permissionDenied, setPermissionDenied] = useState(false);
    const [activationSuccess, setActivationSuccess] = useState(false);
    return (
      <Provider>
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey200 }}>
          <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35, right: 10 }} />
                    <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 43, right: 10 }}>Payments</Text>
                </View>
            </TouchableOpacity>
            <Text style={{ margin: 15, color: MD2Colors.grey700, fontSize: 15, top: 5 }}>UPI</Text>
            <View style={{ backgroundColor: '#fff', padding: 12, top: 5 }}>
                <View style={{ flexDirection: 'row', margin: 10 }}>
                    <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReKG34T-CqcfG2T3vTuYPi-UR2XHbdMoP9mw&s' }} style={{ height: 30, width: 30, alignItems: 'flex-start', margin: 10 }} />
                    <Text style={{ fontSize: 17, fontWeight: '400', alignSelf: 'center' }}>Swiggy UPI</Text>
                    <TouchableOpacity style={{ alignSelf: 'center' }} onPress={() => setShowInfo(true)}>
                        <Text style={{ color: MD2Colors.orange500, left: 150 }}>MANAGE</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={{ margin: 15, color: MD2Colors.grey700, fontSize: 15, top: 5 }}>SAVED CARDS</Text>
            <View style={{ backgroundColor: '#fff', padding: 12, top: 5 }}>
                <View style={{ flexDirection: 'row', gap: 20, alignSelf: 'center', marginRight: 220 }}>
                    <IconButton icon="plus" size={26} iconColor={'#FD5602'} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200, borderRadius: 5 }} onPress={() => navigation.navigate('Newcardadd')} />
                    <Text style={{ fontSize: 15, fontWeight: '500', color: '#FD5602', alignSelf: 'center', right: 7 }}>Add New CARD</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 7, marginLeft: 60 }}>
                    <Image source={{ uri: 'https://www.citypng.com/public/uploads/preview/hd-visa-payment-logo-png-7017516947777256ndfrewd52.png' }} style={{ height: 30, width: 45, }} />
                    <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/2560px-MasterCard_Logo.svg.png' }} style={{ height: 30, width: 45, }} />
                    <Image source={{ uri: 'https://www.citypng.com/public/uploads/preview/hd-amex-american-express-logo-png-701751694708970jttzjjyo6e.png' }} style={{ height: 30, width: 45 }} />
                    <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXLS5m-TcVyS3mz-j6lOkpznUDLUXVT3Pz7a0YH3h9JKVOEhBZboV2Flb5Ahpq2Tw4kpM&usqp=CAU' }} style={{ height: 30, width: 45 }} />
                    <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Zeta_Services_logo.png' }} style={{ height: 30, width: 45 }} />
                    <Image source={{ uri: 'https://logowik.com/content/uploads/images/438_ticket_restaurant.jpg' }} style={{ height: 30, width: 45 }} />
                </View>
            </View>
            <Text style={{ margin: 15, color: MD2Colors.grey700, fontSize: 15, top: 5 }}>WALLET</Text>
            <View style={{ backgroundColor: '#fff',height:500,padding:20}}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwHytYZjNrJHmmHHguVDzBBcxSmBIc2RL1I7NNhSpoiNPKx5O-Fnj6D9dSxIfEv3R3s1w&usqp=CAU' }} style={{ height: 30, width: 30, marginRight: 10 }} />
                        <Text style={{ fontSize: 17, fontWeight: '400' }}>MobiKwik</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Walletlinkmobikwik1')}>
                        <Text style={{ color: MD2Colors.orange500 }}>LINK ACCOUNT</Text>
                    </TouchableOpacity>
                </View>
                <Divider style={{ height: 0.7, top: 15 }} />
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', top: 30 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPzdyHnhgKNYEFL714FCEbmVqMi13nRTdd_8_udHEc8j2PMhe-SSK8hZDfYw0cebVLkCk&usqp=CAU' }} style={{ height: 30, width: 30, marginRight: 10 }} />
                        <Text style={{ fontSize: 17, fontWeight: '400' }}>PhonePe</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Walletlinkphonepe1')}>
                        <Text style={{ color: MD2Colors.orange500 }}>LINK ACCOUNT</Text>
                    </TouchableOpacity>
                </View>
                <Divider style={{ height: 0.7, top: 40 }} />
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', top: 50 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Image source={{ uri: 'https://m.media-amazon.com/images/G/01/amazonpayments/documentation/AmazonPay_BrandAssets/Logos/amazonpay-secondary-logo-rgb_clr.png' }} style={{ height: 30, width: 40, marginRight: 10 }} />
                        <Text style={{ fontSize: 17, fontWeight: '400' }}>Amazon Pay</Text>
                    </View>
                    <TouchableOpacity>
                        <Text style={{ color: MD2Colors.orange500 }}>LINK ACCOUNT</Text>
                    </TouchableOpacity>
                </View>
            </View> 
            <Portal>
          {showInfo && visible && (
            <View style={{position: 'absolute',bottom:0,left:0,right:0,backgroundColor:MD2Colors.grey100,padding: 15,borderRadius:25,elevation: 5,shadowColor: '#000',shadowOpacity: 0.2,shadowRadius: 5}}>
              <View style={{flexDirection:'row'}}>
                <Text style={{fontSize:25,fontWeight:'bold',margin:10}}>Swiggy UPI</Text>
                <IconButton icon="close" size={20} iconColor={MD2Colors.grey500} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200,marginLeft:190}} onPress={() => setVisible(false)}/> 
              </View>
              <Divider style={{height:0.9,top:10}}/>
              <View style={{flexDirection:'row',marginTop:40,}}>
                <IconButton icon="credit-card-multiple-outline" size={20} iconColor={MD2Colors.blue500} style={{ backgroundColor: MD2Colors.grey200}}/> 
                <Text style={{fontSize:18,fontWeight:'600',top:10,marginLeft:15}}>Faster payments than any other</Text>
              </View>
              <Text style={{fontSize:18,fontWeight:'600',marginBottom:30,bottom:15,marginLeft:60}}>UPI app</Text>
              <View style={{flexDirection:'row'}}>
                <IconButton icon="alpha-s-circle" size={20} iconColor={MD2Colors.orange500} style={{ backgroundColor: MD2Colors.grey200}}/> 
                <Text style={{fontSize:18,fontWeight:'600',top:10,marginLeft:15}}>You can delete your saved card from</Text>
              </View>
              <Text style={{fontSize:18,fontWeight:'600',marginBottom:30,bottom:15,marginLeft:60}}>account section at any time</Text>
              <TouchableOpacity style={{ margin: 10, backgroundColor: '#00ab41', padding: 15, borderRadius: 15 }}
                  onPress={() => Alert.alert('Permission Request', 'Do you allow us to make phone calls?', [
                      {
                        text: 'No',
                        onPress: () => {
                          setShowInfo(false);
                          setPermissionDenied(true);
                        },
                        style: 'cancel',
                      },
                      {
                        text: 'Yes',
                        onPress: () => {
                          setShowInfo(false);
                          setActivationSuccess(true);
                        },
                      },
                    ])
                  }
                >
                  <Text style={{ textAlign: 'center', color: 'white', fontSize: 20, fontWeight: '800' }}>Proceed</Text>
                </TouchableOpacity>
            </View>
          )}
        </Portal>
        <Portal>
            {permissionDenied && close1 &&(
              <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor:MD2Colors.grey100, padding: 20, borderRadius: 25 }}>
                <View style={{flexDirection:'row'}}>
                  <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 10 }}>Permission Needed</Text>
                  <IconButton icon="close" size={20} iconColor={MD2Colors.grey500} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200,marginLeft:150,bottom:10}} onPress={() => setClose1(false)}/> 
                </View>
                <Text style={{ fontSize: 16 }}>We need permissions to access your SMS and File Storage to verify the registered UPI account</Text>
                <TouchableOpacity onPress={() => setPermissionDenied(false)} style={{ marginTop: 20, padding: 15, backgroundColor:'#00ab41', borderRadius: 10 }}>
                  <Text style={{ textAlign: 'center', fontSize: 16 }}>Retry</Text>
                </TouchableOpacity>
              </View>
            )}
          </Portal>
          <Portal>
            {activationSuccess && close2 &&(
              <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '', padding: 20, borderRadius: 25 }}>
                <View style={{flexDirection:'row'}}>
                  <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 10, color: '#00ab41' }}>Quick Activation Success!</Text>
                  <IconButton icon="close" size={20} iconColor={MD2Colors.grey500} style={{ backgroundColor: MD2Colors.white, borderWidth: 1, borderColor: MD2Colors.grey200,marginLeft:95,bottom:10}} onPress={() => setClose2(false)}/> 
                </View>
                <Text style={{ fontSize: 16 }}>You’ve successfully activated the service.</Text>
                <TouchableOpacity onPress={() => setActivationSuccess(false)} style={{ marginTop: 20, padding: 15, backgroundColor: '#00ab41', borderRadius: 10 }}>
                  <Text style={{ textAlign: 'center', fontSize: 16, color: 'white' }}>OK</Text>
                </TouchableOpacity>
              </View>
            )}
          </Portal>
        </ScrollView>
        </View>
      </Provider>
    );
};