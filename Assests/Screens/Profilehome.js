import React, { useState, useEffect, useRef } from 'react';
import {View,Text,TouchableOpacity,ScrollView,Dimensions,Image} from 'react-native';
import { IconButton, MD2Colors, Divider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Profilehome({navigation}) {
  const [user, setUser] = useState(null);
  const [isAccountExpanded, setIsAccountExpanded] = useState(false);
  const [isUnlimitedExpanded, setIsUnlimitedExpanded] = useState(false);
  const [isPaymentsExpanded, setIsPaymentsExpanded] = useState(false);
  const [showPastOrdersButton, setShowPastOrdersButton] = useState(true);

  const pastOrderRef = useRef(null);
  const windowHeight = Dimensions.get('window').height;

  useEffect(() => {
    const loadUser = async () => {
      try {
        const name = await AsyncStorage.getItem('user_name');
        const email = await AsyncStorage.getItem('user_email');
        const phone = await AsyncStorage.getItem('user_phone');

        if (name || email || phone) {
          setUser({
            name: name || 'Name not set',
            email: email || 'Email not set',
            phone: phone || 'Phone not set',
          });
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Failed to load user data:', error.message);
      }
    };
     const unsubscribe = navigation.addListener('focus', loadUser);
    return unsubscribe;
  }, [navigation]);
  
  const handleScroll = (event) => {
    pastOrderRef.current?.measure((fx, fy, width, height, px, py) => {
      setShowPastOrdersButton(!(py < windowHeight - 120));
    });
  };

  return (
    <View style={{ flex: 1}}>
     <ScrollView contentContainerStyle={{ backgroundColor:MD2Colors.grey100,paddingBottom:150}} onScroll={handleScroll} scrollEventThrottle={16}>
      <View style={{ backgroundColor: '#fff',padding:20}}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
            <IconButton icon="arrow-left" size={28} style={{ marginRight: 20, right: 15 }} onPress={()=>navigation.goBack()}/>
            <TouchableOpacity style={{backgroundColor: MD2Colors.orange200,borderRadius: 15,width: 50,height: 30,marginTop: 10}} onPress={()=> navigation.navigate('Helpprofile')}>
              <Text style={{ color: MD2Colors.orange700, textAlign: 'center', fontSize: 12, top: 5 }}>Help</Text>
            </TouchableOpacity>
          </View>
          {user ? (
            <View>
              <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{user.name}</Text>
              <Text style={{ color: 'gray', marginTop: 5 }}>{user.phone} · {user.email}</Text>
            </View>
          ) : (
            <Text style={{ fontSize: 16, color: 'red' }}>User not logged in</Text>
          )}
          <TouchableOpacity onPress={()=> navigation.navigate('Editprofile')}>
            <Text style={{ color: MD2Colors.orange600, marginTop: 5, fontWeight: 'bold' }}>Edit Profile{'>'}</Text>
          </TouchableOpacity>
          <Divider style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 15 }} />
          <TouchableOpacity onPress={() => setIsUnlimitedExpanded(prev => !prev)} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Unlimited free deliveries, extra discounts & more!</Text>
              <Text style={{ color: 'gray', marginTop: 4 }}>Join now to unlock exclusive benefits</Text>
            </View>
            <Icon name={isUnlimitedExpanded ? 'chevron-up' : 'chevron-down'} size={24} color="gray" style={{ right: 37 }} />
          </TouchableOpacity>
         {isUnlimitedExpanded && (
           <View style={{ marginTop: 10 }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }} onPress={()=> navigation.navigate('Buyone')}>
                <IconButton icon="crown-outline" size={20} />
                <Text>Join Swiggy One {'>'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }} onPress={()=> navigation.navigate('Redeemnowpage')}>
                <IconButton icon="ticket-percent-outline" size={20} />
                <Text>Redeem Membership Coupon{'>'}</Text>
              </TouchableOpacity>
            </View>
          )}
          <Divider style={{ height: 1, backgroundColor: '#e0e0e0', marginVertical: 15 }} />
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Hdfccreditcard')}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Swiggy HDFC Bank Credit Card</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>Apply for the card and start earning cashbacks!</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Myvouchers')}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>My Vouchers</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>Scratch and win exciting vouchers</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <TouchableOpacity onPress={() => setIsAccountExpanded(prev => !prev)} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>My Account</Text>
              <Text style={{ color: 'gray', marginTop: 4 }}>Favourites, Hidden restaurants & Settings</Text>
            </View>
            <Icon name={isAccountExpanded ? 'chevron-up' : 'chevron-down'} size={24} color="gray" style={{right:10}}/>
          </TouchableOpacity>
          {isAccountExpanded && (
            <View style={{ marginTop: 10 }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }} onPress={()=> navigation.navigate('Favourites')}>
                <IconButton icon="heart-outline" size={20} />
                <Text>Favourites</Text>
                <IconButton icon="chevron-right" size={20} style={{marginLeft:200}} />
              </TouchableOpacity>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }} onPress={()=> navigation.navigate('Restaurants')}>
                <IconButton icon="store-outline" size={20} />
                <Text>Hidden Restaurants</Text>
                <IconButton icon="chevron-right" size={20} style={{marginLeft:142}} />
              </TouchableOpacity>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={()=> navigation.navigate('Settings')}>
                <IconButton icon="cog-outline" size={20} />
                <Text>Settings</Text>
                <IconButton icon="chevron-right" size={20} style={{marginLeft:215}} />
              </TouchableOpacity>
            </View>
          )}
          <Divider style={{ marginVertical: 15, height: 1 }} />
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Accountstatements')}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Account Statement</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>Get statements for reimbursement or book keeping!</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Corporaterewards')}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Corporate Rewards</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>Exclusive offers for corporate employees</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Studentsrewards')}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Student Rewards</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>Exclusive offers for college students</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Myeatlists')}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>My Eatlists</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>View all your saved lists in one place</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <View>
            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Addresses')}> 
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Addresses</Text>
              <IconButton icon="chevron-right" size={20} />
            </TouchableOpacity>
            <Text style={{ color: 'gray', bottom: 20 }}>Share, Edit & Add New Addresses</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </View>
          <TouchableOpacity onPress={() => setIsPaymentsExpanded(prev => !prev)} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Payments & Refunds</Text>
              <Text style={{ color: 'gray', marginTop: 4 }}>Refund Status & Payment Modes</Text>
            </View>
            <Icon name={isPaymentsExpanded ? 'chevron-up' : 'chevron-down'} size={24} color="gray" style={{ right:14}} />
          </TouchableOpacity>
          {isPaymentsExpanded && (
            <View style={{ marginTop: 10 }}>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }} onPress={()=> navigation.navigate('Refundstatus')}>
                <IconButton icon="alpha-s-box-outline" size={20} />
                <Text>Refund Status</Text>
                <IconButton icon="chevron-right" size={20} style={{marginLeft:190}} />
              </TouchableOpacity>
              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }} onPress={()=>navigation.navigate('Paymentsmode')}>
                <IconButton icon="card-text-outline" size={20} />
                <Text>Payment Modes</Text>
                <IconButton icon="chevron-right" size={20} style={{marginLeft:177}} />
              </TouchableOpacity>
            </View>
          )}
          <Divider style={{ marginVertical: 10, height: 1,top:10}} />
          <TouchableOpacity style={{top:10}} onPress={()=> navigation.navigate('Partnerrewards')}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Partner Rewards</Text>
              <IconButton icon="chevron-right" size={20} />
            </View>
            <Text style={{ color: 'gray', bottom: 20 }}>Earn rewards with every Swiggy order</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </TouchableOpacity>
          <TouchableOpacity style={{top:10}} onPress={()=> navigation.navigate('Moneyandgiftcards')}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Swiggy Money & Gift Cards</Text>
              <IconButton icon="chevron-right" size={20} />
            </View>
            <Text style={{ color: 'gray', bottom: 20 }}>Account balance, Gift cards & Transaction History</Text>
            <Divider style={{ marginVertical: 10, height: 1 }} />
          </TouchableOpacity>
          <TouchableOpacity style={{top:10}} onPress={()=> navigation.navigate('Referandearn')}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Refer & Earn Program</Text>
              <IconButton icon="chevron-right" size={20} />
            </View>
            <Text style={{ color: 'gray', bottom: 20 }}>Refer friends & earn upto 2500 cashback on Swiggy</Text>
          </TouchableOpacity>
        </View>
          <View ref={pastOrderRef}>
            <Text style={{ fontSize: 17,marginVertical:20,margin:10}}>PAST ORDER</Text>
          </View>
        <View style={{ backgroundColor: '#fff',padding:20}}>
          <View style={{ backgroundColor: 'white'}}>
           <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <Text style={{fontWeight:'bold',fontSize:16}}>Sri Gruhalaxmi Home Foods</Text>
            <View style={{flexDirection:'row',justifyContent:'flex-end'}}>
              <Text> Delivered</Text>
              <Icon name="check-circle" size={20} color={'green'} style={{marginLeft:5}}/>
            </View>
           </View>
           <Text style={{color:'grey',marginTop:5}}>Madhavadhara</Text>
           <View style={{flexDirection:'row',justifyContent:'flex-start',marginTop:5}}>
            <Text style={{fontSize:16,color:'grey'}}>498</Text>
            <Icon name="chevron-right" size={20} color={'grey'} style={{marginLeft:5}}/>
           </View>
           <View style={{borderBottomColor:'grey',borderBottomWidth:1,borderStyle:'dashed',marginVertical:10}}/>
            <Text style={{fontSize:15,color:'grey',marginTop:3}}>Badam Milk(3),Kalakand(1)</Text>
            <Text style={{fontSize:15,color:'grey',marginTop:1}}>October 20, 1:56 PM</Text>
            <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:5}}>
              <TouchableOpacity style={{borderColor:'black',borderWidth:1,padding:10,width:'47%',marginTop:10}} onPress={()=>navigation.navigate('Myaccountreorder')}>
                <Text style={{color:'black',textAlign:'center',fontWeight:'500'}}>REORDER</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{borderColor:MD2Colors.orange700,borderWidth:1,padding:10,width:'47%',marginTop:10}} onPress={()=>navigation.navigate('Rateorder')}>
                <Text style={{color:MD2Colors.orange700,textAlign:'center',fontWeight:'500'}}>RATE ORDER</Text>
              </TouchableOpacity>
            </View>
            <Image style={{height:170,width:'380'}} source={require('../Images/feedback.jpg')}/>
            <View style={{borderBottomColor:'black',borderBottomWidth:2,marginVertical:20}}/>
            <Text style={{fontSize:17,fontWeight:'bold',color:MD2Colors.orange600}}>VIEW MORE ORDERS</Text>
         </View>
        </View>
        <View style={{ backgroundColor: '#fff',padding:20,marginTop:20}}>
          <TouchableOpacity style={{flexDirection:'row',justifyContent:'space-between'}} onPress={()=>navigation.navigate('Logoutpage')}>
            <Text style={{fontWeight:'bold',fontSize:16}}>LOGOUT OPTIONS</Text>
            <Icon name="chevron-right" size={20} color={'grey'} style={{marginLeft:5}}/>
          </TouchableOpacity>
        </View>
        <Text style={{fontSize:15,marginVertical:20,textAlign:'center',color:MD2Colors.grey700}}>App version 4.77.3(1368)</Text>
      </ScrollView>

      {/* Floating Button */}
      {showPastOrdersButton && (
        <TouchableOpacity
          onPress={()=> navigation.navigate('Reorder')}
          style={{
            position: 'absolute',
            bottom: 20,
            left: 100,
            backgroundColor: 'black',
            padding: 12,
            borderRadius: 25,
            alignItems: 'center',
            zIndex: 999,
            width:'50%',
            
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>BROWSE PAST ORDERS</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
