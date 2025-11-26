import React,{useState} from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image,FlatList} from 'react-native';
import { IconButton, MD2Colors, Card, Divider,Provider,Portal, RadioButton} from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function Paymentbuyone({navigation}) {
    const [selectedId,setSelectedId]=useState();
    const [hasCredCard, setHasCredCard] = useState(false); // set to true if user has a card
    const handleNavphonepe=() =>{
      console.log('Pay via PhonePe');
      navigation.navigate('Payphonepeupi');
    };
    const handleNavairtelupi=() =>{
      console.log('Pay via AirtelUPI');
      navigation.navigate('Payairtelupi');
    };
    const cred=() =>{
      console.log('Pay via CRED');
      if (hasCredCard) {
        navigation.navigate('Holdonpage');
      } else {
        navigation.navigate('Holdonpagefailed');
      }
    };
    const Data1=[{id:1,name1:'HDFC',imgUrl:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADgCAMAAADCMfHtAAAAe1BMVEXtIyr///8ATI/vTVHtHybuOj/vR0v72NnsAAnsAAT609TsBBP84eL4t7n4wMHuO0HwYWXtGiKarMcAQoqCmLrh5u4AOofY4Or++PjuNzzsERv60NH+9fXwXGD1mZv1oKHv8vYALoLuLDP5xMXxa28AMoN5kbb2qqvwVlq0k2IzAAACMElEQVR4nO3d3VLCMBBA4VTENKgg/mBbQFBA+/5PqPeGmdTsdiNzzgPs7nfbmbZuO9Fv4avmd5VfjLB766bX+gVfxfJhhN3tj9CpV58R1vqrr6cIRUKoGEKhECqGUCiEiiEUCqFiCIVCqBhCoRAqhlAohIohFAqhYgiFQqgYQqEQKoZQKISKIRTqXwi7OqMwiwtDztBOVti9+dnfW2+iws06Y6bfJRGThbf30RstO9xeunCOECFC8xAiRGgfQoQI7UOIEKF9CBEitA8hQoT2IUSI0D6ECBHahxAhQvuMhPvH/PZFC1/en3J7fy1buLrKbYUQIUKECBEiRIgQIUKECBEiRBgTtsuUL7nWBQrrlMOXrZtMFwl9zIsTHj5SDp9OXNq41EYUpuYa0XHlCRuEA0OIEOHwEA4NIUKEw0M4NIQIEQ4P4dAQItQQio4rUFi540NK/aE44bpPuvzo2mVKocAnwiHp8tS/kv3np/oIESJEiBAhQoQIESJEiBAhQoQR4Sn7DctT2cL953Nuny9FC0cMIUKE9iFEiNA+hAgR2ocQIUL7ECJEaB9ChAjtQ4gQoX0IESK0DyFChPZdvlD47/Hd7i6n+CuATdbMr05U6LqQ0ywq9Fkzk4ADhFnVPi6s9VcjFAqhYgiFQqgYQqEQKoZQKISKIRQKoWIIhUKoGEKhECqGUCiEiiEUCqFiCIVCqBhCoRAqhlAoa6F+4YwwjLC7df2Nfq2vmt9Vvh1hd/8NC+gAazTwAwsAAAAASUVORK5CYII='},
        {id:2,name1:'ICICI',imgUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuVzhe4ITBdj4D94ZDJqUPr7fG4pamhvaGklAN246S5ECIQILmPTSKuQ5envIyz_twRDM&usqp=CAU'},
        {id:3,name1:'SBI',imgUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwx-VfRhZL8SWCoDgyW1UXcrjJUNDDaZz_4MT6Dj-K-jXf7WdL8Md0Rt4UcLNFSPAOUU4&usqp=CAU'},
        {id:4,name1:'Axis',imgUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Mq6-Ybr4qwOUK6HgTHZ8VfFr67VFe47OVw&s'},
        {id:5,name1:'Kotak',imgUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUKsg-sGcHbqaOPoVpwcS6wG5e6lNCCeU_q3K7am2jh8wjbPZ1OB0HYQe9-KHP-qIkI2Q&usqp=CAU'},
        {id:6,name1:'Yes',imgUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDsYzneRj-DAin39b32jM5j9zNkAw8WOY6CXou8qdknrdEtd3GgtqPpxj3oLGxGWNjWio&usqp=CAU'},
        {id:7,name1:'Citi',imgUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwaH2tA_xZ6_n40ufQGFI2RG6X1fDLcDpq80oZaXJNU9eS0i0rZuH29NlM-Q8lKZm1-V4&usqp=CAU'}
    ];
     const renderitem = ({ item }) => {
        return (
         <View style={{height:100}} >
          <Card style={{ width:65,height:60,margin:10, backgroundColor: MD2Colors.white}}>
          <Card.Cover style={{height: 60,width:65,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey300}} source={{uri:item.imgUrl}}/>
          <Text style={{fontSize:14,textAlign:'center',top:10}}>{item.name1}</Text>
          </Card>
          </View>
        );
      };
    return(
        <View style={{flex:1,backgroundColor:MD2Colors.grey100}}>
          <TouchableOpacity onPress={()=> navigation.goBack()}>
            <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:36}}>Payment Options</Text>
                <Text style={{fontSize:15,color:MD2Colors.grey400,marginTop:58,right:140}}>Total:30</Text>
            </View>
            <Divider />
          </TouchableOpacity>
            <ScrollView contentContainerStyle={{paddingBottom:50}}>
            <View style={{backgroundColor:'#83f38f',flexDirection:'row',gap:10}}>
            <IconButton icon="sale" size={26} iconColor={'#00ab41'} style={{left:5,bottom:3}}></IconButton>
              <Text style={{color:'#00ab41',fontSize:15,top:12}}>Save upto 3 more with payment offers</Text>
              <IconButton icon="chevron-right" size={25} iconColor={"#00ab41"} style={{ top:12,left:40}} />
            </View>
            <Text style={{fontSize:17,fontWeight:'500',margin:10,marginVertical:20,margin:14}}>Wallets</Text>
            <Card style={{height:200,margin:10,backgroundColor:MD2Colors.white}}>
              <Card.Content style={{flexDirection:'row',height:65,justifyContent:'space-between'}}>
                  <Card.Cover style={{height:40,width:40,borderRadius:30,backgroundColor:MD2Colors.white,padding:5}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhPQ1Yce3fH_AXxuMHUg4NWoRkxlrfOn4-ww&s'}}/>
                  <Text style={{fontSize:15,fontWeight:'500',marginRight:100,top:5}}>Amazon Pay Balance</Text>
                  <Text style={{fontSize:13,color:'#FD5602'}}>Link Account</Text>
              </Card.Content>
              <Divider />  
              <Card.Content style={{flexDirection:'row',height:66,justifyContent:'space-between',top:20}}>
                  <Card.Cover style={{height:40,width:40,borderRadius:30,backgroundColor:MD2Colors.white,padding:5}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNKPIjqCe07YG6F3Ikr9NRjFr42AmuvuRr2A&s'}}/>
                  <Text style={{fontSize:15,fontWeight:'500',marginRight:170,top:5}}>PhonePe</Text>
                  <TouchableOpacity onPress={()=>navigation.navigate('Walletlinkphonepe1')}>
                    <Text style={{fontSize:13,color:'#FD5602'}}>Link Account</Text>
                  </TouchableOpacity>
              </Card.Content>
              <Divider /> 
              <Card.Content style={{flexDirection:'row',height:65,justifyContent:'space-between',top:20}}>
                  <Card.Cover style={{height:40,width:40,borderRadius:30,backgroundColor:MD2Colors.white,padding:5}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwBLKgulWecs7jqX2BDxOv06F78bawJ8KHA&s'}}/>
                  <Text style={{fontSize:15,fontWeight:'500',marginRight:165,top:5}}>MobiKwik</Text>
                  <TouchableOpacity onPress={()=>navigation.navigate('Walletlinkmobikwik1')}>
                    <Text style={{fontSize:13,color:'#FD5602'}}>Link Account</Text>
                  </TouchableOpacity>
              </Card.Content>           
            </Card>
            <View style={{flexDirection:'row',marginTop:15,margin:10,gap:10}}>
                <Image source={{uri:'https://bl-i.thgim.com/public/migration_catalog/6p42cy/article23255146.ece/alternates/FREE_1200/UPIlogojpg'}} style={{height:50,width:50,borderRadius:30}}/>
                <Text style={{fontSize:17,fontWeight:'500',marginTop:10}}>Pay by any UPI App</Text>
            </View>
            <Card style={{margin:10,backgroundColor:MD2Colors.white}}>
              <Card.Content style={{flexDirection:'row',height:65,justifyContent:'space-between'}}>
                  <Card.Cover style={{height:40,width:45,borderRadius:30,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNKPIjqCe07YG6F3Ikr9NRjFr42AmuvuRr2A&s'}}/>
                  <Text style={{fontSize:15,fontWeight:'500',marginRight:180,top:5}}>PhonePe</Text>
                  <RadioButton value="PhonePe" status={selectedId==='PhonePe'?'checked':'unchecked'} onPress={()=> setSelectedId('PhonePe')}/>
              </Card.Content>
              <Text style={{bottom:20,marginLeft:60,fontSize:15,color:'#00ab41',left:5}}>Up to 100 cashback using RuPay Credit</Text> 
              <Text style={{bottom:20,marginLeft:60,fontSize:15,color:'#00ab41',left:5}}>Card on UPI transcations above 299</Text>
              {selectedId === 'PhonePe' && (
                 <TouchableOpacity style={{backgroundColor: MD2Colors.green600,marginHorizontal: 20,marginBottom: 10,borderRadius: 8,paddingVertical: 12,alignItems: 'center'}} onPress={handleNavphonepe}>
                    <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Pay via PhonePe</Text>
                  </TouchableOpacity>
              )}                 
              <Divider />  
              <Card.Content style={{flexDirection:'row',height:66,justifyContent:'space-between',top:20}}>
                  <Card.Cover style={{height:40,width:45,borderRadius:30,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh9lAz-KTomEueyV8KZcJ0aaFewBtnzpTiNQ&s'}}/>
                  <Text style={{fontSize:15,fontWeight:'500',marginRight:180,top:5}}>Airtel UPI</Text>
                  <RadioButton value="AirtelUPI" status={selectedId==='AirtelUPI'?'checked':'unchecked'} onPress={()=> setSelectedId('AirtelUPI')}/>
              </Card.Content>
              {selectedId === 'AirtelUPI' && (
                <TouchableOpacity style={{backgroundColor: MD2Colors.green600,marginHorizontal: 20,marginBottom: 10,borderRadius: 8,paddingVertical: 12,alignItems: 'center'}} onPress={handleNavairtelupi}>
                  <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Pay via Airtel UPI</Text>
                </TouchableOpacity>
              )}
             <Divider /> 
             <Card.Content style={{flexDirection:'row',height:65,top:20,gap:20}}>
              <IconButton icon="plus" size={26} iconColor={'#FD5602'} style={{right:10,bottom:5,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5}} onPress={()=>navigation.navigate('Newupiadd')}/>
              <Text style={{fontSize:15,fontWeight:'500',color:'#FD5602',right:30}}>Add New UPI</Text>
             </Card.Content> 
             <Text style={{bottom:20,marginLeft:60}}>You need to have a registered UPI ID</Text>          
           </Card> 
           <Text style={{fontSize:17,fontWeight:'500',margin:10,marginVertical:20,margin:14}}>Netbanking</Text>
           <Card style={{backgroundColor:MD2Colors.white,borderRadius:15,height:145,margin:10}}>
            <FlatList data={Data1} renderItem={renderitem} keyExtractor={(item)=>item.id} horizontal={true}/> 
            <Divider /> 
            <Text style={{color:'#FD5602',fontWeight:'bold',margin:10}}>MORE BANKS</Text> 
           </Card>
           <Text style={{fontSize:17,fontWeight:'500',marginTop:15,margin:10}}>Credit & Debit Cards</Text>
           <Card style={{borderRadius:15,margin:10,backgroundColor:MD2Colors.white}}>
           <Card.Content style={{flexDirection:'row',height:65,top:20,gap:20}}>
              <IconButton icon="plus" size={26} iconColor={'#FD5602'} style={{right:10,bottom:25,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5}} onPress={()=>navigation.navigate('Newcardadd')}/>
              <Text style={{fontSize:15,fontWeight:'500',color:'#FD5602',right:30,marginBottom:30,bottom:15}}>Add New Card</Text>
             </Card.Content> 
             <Text style={{bottom:20,marginLeft:60}}>Save and Pay via Cards</Text>          
           </Card>
           <Text style={{fontSize:17,fontWeight:'500',marginTop:15,margin:10}}>Pay Later</Text>
           <Card style={{margin:10,backgroundColor:MD2Colors.white}}>
              <Card.Content style={{flexDirection:'row',height:65,top:20,gap:20}}>
                <IconButton icon="simple-icons" size={26} iconColor={MD2Colors.grey400} style={{right:10,bottom:5,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5,bottom:20}}></IconButton>
                <Text style={{fontSize:15,fontWeight:'500',color:MD2Colors.grey600,right:30,bottom:15}}>Simpl</Text>
              </Card.Content> 
              <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400}}>You are ineligible to use Simpl. Try other</Text>
              <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400}}>payment methods.</Text>
           </Card>
           <Text style={{fontSize:17,fontWeight:'500',marginTop:15,margin:10}}>CRED pay</Text>
           <Card style={{margin:10,backgroundColor:MD2Colors.white}}>
              <Card.Content style={{flexDirection:'row',height:65,justifyContent:'space-between'}}>
                  <Card.Cover style={{height:40,width:45,borderRadius:30,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5}} source={{uri:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAflBMVEUAAAD///+ioqLNzc3o6OiDg4P4+PisrKy3t7fKysqlpaUYGBi9vb2Xl5f6+vrz8/Pd3d2NjY0iIiLV1dV4eHhJSUlEREQ+Pj5mZmawsLA5OTkwMDBycnLk5OSRkZFdXV1PT0+bm5spKSkQEBBVVVUyMjJ9fX2GhoZjY2MjIyM50g8UAAAE+0lEQVR4nO2de0OqMByGRxZJKZKXsjLTLO18/y948nTh/ckPL8HGxnmfP2FMHi6v28BpDCGEEEIIIYQQQgghhBBCCCGEEEIIIYQQQgghhPwXzM7c0r91LJhFzrlxKth3LxhF1y4Nn5owHLs0PG/C8IKGFgyzjguSQWOGXVcf15jhmauPi2lYPzSsGRpagIY1Q0ML0NAML6uxEbX5aFi5A5neQW2tNIwyqK2dhhHURkMLHDRctt7wrnqHF2rz0bAKw9YbXtPQBTSsBA2dQMNK0NAJ/6Xh9L77K14KlXtqmES/pHgh+Gl48VvBYAy7NKQh4LVhJzmZu0LlPhte1lK5z4ZXtVROQyfQsBI0dAINK9F+Q5OlcZyOYEHrDAvQ0AI0rBkaWoCGNUNDC9Dw+2WMejr9fhr2/i3o1PNxHhsm9XwcDS1AQxqeCA0tYNdwNp/P+1NY0DbD1b9NvR+nqWAYyEgUDfdAQyfQkIZ7oaETrPaAgzKMJofr6osfAJnQDKPecH9N4+2vK9ZiUSCGl9E3+97RfP2cBWYgFgZi+PZjGKXrYgWfZX5eaFzi4kAMzThXjJ6etUruoQQuD8UwvxW3dB52q8Bftw2wMxiQobkbgUVXTBE0HsCqudwsIENjnnEim/xme8Vppu53NwrK0JgNnKz4cx6kN3xjOgnlPe89T2bOwCd7lgGTvSob+GwYq02YIUYOXrbxTK088djw46JTmzC3GDk/zLWiZv69Gpb5YJg3YfRniNPC3Fn6g7d1Xg6W+mC4yHc97aubbIRf8qiVeYaMxUmofDAUTZiBfn/l5zlbaOsfO3gIcI0XhvJ1fTUjzUuy7wBgxj4txCpPDM0L5ol+GU5G6UCf4XG57xrwxfDjbsT5FAttlT2IRlzxEPhjaMwMdrUkcopgwKhZ3Jih+sUwh70tueMkj6IRp17caVOGqdrtO9wsKy+9UItcRU0ZfnT7ir/pMT+Z+XVWCj1DRPQS9TO+Tr/Wb9TVlsi/uXorbf0E76zyCSQxYFI9Y6ExdMwlXxtTEFiqJTByIj1yXjF59UbcAo5UXNveHwVeXal++dxAkbg4Q64ImN6bVsMjdkoG6g1hEXGvnR9qpn0U2Ykc0QJaqJtjBpV0ROyywCaMnpmiZziC83TEV4qYh6mmNwBPRnSJ9Myc4GG4/0olETD6yVnHeA2raeaGG9yRrrojMzwM28gRo1P6yRGHbuT6BtwBR2FKBvBv0rxEfIUntVcchjI7510fTHbKCu+1kljFyMnJ1KnyZYA6naW8lBfsueqxel2ccuF8qhUUAXp0090++MUcjdRYncj/Gig52V4EqI7Ik0T9/sYi+nAVjh4ffPDoHhGreu9381Wkp/7LwbsI0L3t9aYQeaK3VrdFMnXY2LcA1TkmVqeH+1ueBKiOGBAsSUsFEaBNtEBPQYy5jBbHbLL0N0B1xpgYeqsFuRAtUO8CVGeeHn1Spv4HqM4VXnjlLRPRUvA2QHVWIhz1UbJwAlTnAb/glFhdYS/foxboKbyLWN3pSIhel63fLdpHPI7o/clXyBao07+qqptlqpyqKfqFFKA6YsRsO+orAjQLK0B1xIDb4BLbdQEGqI7+Kob/LdBTeC+8iuHw3zEcIQZAo2bHQG2BYzDFlzHbwfcgwOHHpsEy3LZEj3r0HS5v/Xb7EUIIIYQQQgghhBBCCCGEEEIIIYQQ4jd/AVdhSof4YcSQAAAAAElFTkSuQmCC'}}/>
                  <Text style={{fontSize:15,fontWeight:'500',marginRight:200,top:5}}>CRED pay</Text>
                  <RadioButton value="CREDpay" status={selectedId==='CREDpay'?'checked':'unchecked'} onPress={()=> setSelectedId('CREDpay')}/>
              </Card.Content>
              <Text style={{bottom:20,marginLeft:60,fontSize:15,left:5}}>Pay using CRED</Text> 
              <Text style={{bottom:20,marginLeft:60,fontSize:15,left:5}}>Login to the CRED app on this device...</Text>
              {selectedId === 'CREDpay' && (
                 <TouchableOpacity style={{backgroundColor: MD2Colors.green600,marginHorizontal: 20,marginBottom: 10,borderRadius: 8,paddingVertical: 12,alignItems: 'center'}} onPress={cred}>
                    <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>Pay via CRED</Text>
                  </TouchableOpacity>
              )} 
            </Card> 
            <Text style={{fontSize:17,fontWeight:'500',marginTop:15,margin:10}}>Pluxee</Text>
            <Card style={{margin:10,backgroundColor:MD2Colors.white}}>
                <Card.Content style={{flexDirection:'row',height:65,top:20,gap:20}}>
                  <IconButton icon="plus" size={26} iconColor={MD2Colors.grey400} style={{right:10,bottom:5,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5,bottom:20}}></IconButton>
                  <Text style={{fontSize:15,fontWeight:'500',color:MD2Colors.grey600,right:25,bottom:15}}>Add New Food Card</Text>
                </Card.Content> 
                <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400,left:5}}>Pluxee card needs to be added seperately</Text>
                <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400,left:5}}>for restaurant orders</Text>
                <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400,left:5}}>Not applicable as your cart has a non-food</Text>
                <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400,left:5}}>item</Text>
            </Card>
           <Text style={{fontSize:17,fontWeight:'500',marginTop:15,margin:10}}>Pay on Delivery</Text>
           <Card style={{margin:10,backgroundColor:MD2Colors.white}}>
              <Card.Content style={{flexDirection:'row',height:65,top:20,gap:20}}>
                <IconButton icon="cash" size={26} iconColor={MD2Colors.grey400} style={{right:10,bottom:5,backgroundColor:MD2Colors.white,borderWidth:1,borderColor:MD2Colors.grey200,borderRadius:5,bottom:20}}></IconButton>
                <Text style={{fontSize:15,fontWeight:'500',color:MD2Colors.grey600,right:30,bottom:15}}>Pay on Delivery(Cash/UPI)</Text>
              </Card.Content> 
              <Text style={{bottom:20,marginLeft:60,color:MD2Colors.grey400}}>cash on delivery is not available.</Text>
           </Card>
          </ScrollView>     
        </View>
    );
};