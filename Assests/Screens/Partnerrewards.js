import React,{useState} from 'react';
import { ScrollView, View, Text, TouchableOpacity, Image,Alert} from 'react-native';
import { IconButton, MD2Colors, Divider, Provider,Portal,Card,TextInput} from 'react-native-paper';

export default function Partenerrewards({navigation}){
    const [showInfo, setShowInfo] = useState(false);
    const [visible, setVisible] = useState(true);
    const [bluchipId,setBluchipId] = useState(false);
    return(
     <Provider>
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey100}}>
         <ScrollView contentContainerStyle={{paddingBottom:150}}>
            <View style={{ position: 'relative', backgroundColor:'#0D1130'}}>
                <Image source={require('../Images/indigo.jpeg')}style={{ height: 280, width: '100%', top: 50}}/>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ position: 'absolute', top: 15, left: 10, zIndex: 1 }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{top: 30, right: 11 }}/>
                </TouchableOpacity>
            </View>
            <Text style={{fontSize:28,fontWeight:'bold',textAlign:'center',marginTop:70}}>Link your accounts & earn IndiGo BluChips with Swiggy</Text>
            <Card style={{height:130,width:165,borderRadius:20,borderWidth:1,borderColor:MD2Colors.grey400,marginLeft:25,marginTop:20}}>
               <View style={{backgroundColor:'black',alignSelf:'center',width:130,height:20,borderBottomLeftRadius:7,borderBottomRightRadius:7}}>
                 <Text style={{textAlign:'center',color:'white'}}>Partner Rewards</Text>
               </View>
               <Text style={{textAlign:'center',fontSize:17,fontWeight:'bold',marginTop:15}}>1 IndiGo BluChip</Text>
               <Text style={{textAlign:'center',fontSize:15}}>for evert 100 spent{'\n'}on Swiggy</Text>
            </Card>
            <Divider style={{marginTop:40,height:1.5,margin:15}}/>
            <Text style={{marginTop:15,fontSize:18,fontWeight:'bold',margin:15}}>Reward details</Text>
            <View style={{margin:15,gap:5,bottom:15}}>
                <Text style={{fontSize:16}}>{'\u2022'} Earn 1 IndiGo BluChip on every ₹100 spent on{'\n'}  Swiggy.</Text>
                <Text style={{fontSize:16}}>{'\u2022'} IndiGo BluChips will be added to your account within{'\n'}  24-48 hours after the transaction is completed.</Text>
                <Text style={{fontSize:16}}>{'\u2022'} You can view and access rewards in your IndiGo{'\n'}  BluChip account!</Text>
            </View>
            <Divider style={{marginTop:15,height:1.5,margin:15}}/>
            <Text style={{marginTop:15,fontSize:18,fontWeight:'bold',margin:15}}>How to link your account?</Text>
            <View style={{margin:15,gap:5,bottom:15}}>
                <Text style={{fontSize:16}}>1. Tap "Link Account" to link your IndiGo BluChip{'\n'}    account.</Text>
                <Text style={{fontSize:16}}>2. Enter your unique 9 digit IndiGo BluChip Member{'\n'}    ID & tap "Link now".</Text>
                <Text style={{fontSize:16}}>3. After verification, your accounts will be linked.</Text>
                <Text style={{fontSize:16}}>4. Enjoy your exclusive benefits!</Text>
            </View>
            <Divider style={{marginTop:15,height:1.5,margin:15}}/>
            <Text style={{marginTop:15,fontSize:18,fontWeight:'bold',margin:15}}>Frequently Asked Questions</Text>
            <View style={{margin:15,gap:5,bottom:15}}>
               <Text style={{fontSize:16,fontWeight:'bold'}}>{'\u2022'} Do I need IndiGo BluChip account to earn IndiGo BluChips?</Text>
               <Text style={{fontSize:16}}>Yes, to earn IndiGo BluChips via Swiggy, you need to have a valid IndiGo BluChip account. Join IndiGo BluChip Program and start enjoying the benefits of our partnership!</Text> 
               <Text style={{fontSize:16,fontWeight:'bold'}}>{'\u2022'} How do I become an IndiGo BluChip Member?</Text>
               <Text style={{fontSize:16}}>Head on to IndiGo website or app & enrol yourself to enjoy the benefits of our partnership</Text> 
               <Text style={{fontSize:16,fontWeight:'bold'}}>{'\u2022'} Where can I see the IndiGo BluChips that I have earned?</Text>
               <Text style={{fontSize:16}}>You can login to your IndiGo BluChip account on IndiGo website or app to check your IndiGo BluChips balance in the dashboard section.</Text> 
                <Text style={{fontSize:16,fontWeight:'bold'}}>{'\u2022'} What can I do with the IndiGo BluChips I have earned?</Text>
               <Text style={{fontSize:16}}>You use your IndiGo BluChips to book IndiGo flights & enjoy your travel.</Text> 
            </View>
            <Divider style={{marginTop:15,height:1.5,margin:15}}/>
            <TouchableOpacity onPress={()=>navigation.navigate('Terms')}>
                <Text style={{color:'#FF4D00',margin:15,marginTop:20,fontSize:18,fontWeight:'bold'}}>Terms & Conditions {'>'}</Text>
            </TouchableOpacity>
         </ScrollView>
         <TouchableOpacity style={{margin:15,marginTop:25,backgroundColor:'#FF4D00',borderRadius:15}}
             onPress={() =>{
                setShowInfo(true);
                setVisible(true);
             }}>
            <Text style={{color:'white',margin:15,marginTop:20,fontSize:18,fontWeight:'bold',textAlign:'center'}}>Link Account</Text>
         </TouchableOpacity>
         <Portal>
   {showInfo && visible && (
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        padding: 20,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Share your IndiGo BluChip{'\n12333'}Member ID to link your account</Text>
        <IconButton
          icon="close"
          size={24}
          iconColor={MD2Colors.grey600}
          onPress={() => {
            setShowInfo(false);
            setVisible(false);
          }}
        />
      </View>
      <Text style={{ marginTop: 15, fontSize: 16 }}>Enter your 9-digit BluChip Member ID:</Text>
      <View style={{ marginVertical: 10 }}>
        <TextInput
          placeholder="e.g. 123456789"
          maxLength={9}
          keyboardType="numeric"
          style={{
            borderWidth: 1,
            borderColor: MD2Colors.grey400,
            borderRadius: 10,
            paddingHorizontal: 15,
            height: 50,
            backgroundColor: '#f5f5f5',
          }}
          value={bluchipId}
          onChangeText={setBluchipId}
        />
      </View>
     <Card style={{width:'100%',borderRadius:20,backgroundColor:MD2Colors.grey200,height:140}}>
      <Text style={{ marginTop: 15, fontWeight: 'bold',fontSize:20,margin:10}}>How to find your ID?</Text>
      <Text style={{ marginTop: 5,margin:10}}>
        1. Log in to your IndiGo account.
      </Text>
      <Text style={{ marginTop:1,margin:10}}>
        2. Go to Profile.
      </Text>
      <Text style={{ marginTop: 1,margin:10 }}>
        3. Your Member ID is listed there.
      </Text>
     </Card>
      <TouchableOpacity
        style={{
          backgroundColor: bluchipId.length === 9 ? '#00ab41' : '#ccc',
          padding: 15,
          borderRadius: 10,
          marginTop: 25,
        }}
        disabled={bluchipId.length !== 9}
        onPress={() => {
          Alert.alert('Success', 'Your IndiGo BluChip account has been linked!');
          setShowInfo(false);
          setVisible(false);
        }}
      >
        <Text style={{ textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: 16 }}>
          Link Now
        </Text>
      </TouchableOpacity>
    </View>
  )}
</Portal>

        </View> 
    </Provider>
    );
};