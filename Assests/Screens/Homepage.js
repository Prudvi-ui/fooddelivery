import React, { useState,useEffect} from 'react';
import { View, Text, TouchableOpacity, FlatList, ScrollView, Alert, Modal, TouchableWithoutFeedback, TextInput } from 'react-native';
import { IconButton, MD2Colors, Searchbar, Card, Divider } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
const sampleFoodItems = [
  'Butter Chicken',
  'Butter Naan',
  'Paneer Butter Masala',
  'Burger',
  'Biryani',
];

const sampleRestaurants = [
  { name: 'Punjabi Dhaba', dishes: ['Butter Naan', 'Paneer'] },
  { name: 'Biryani Blues', dishes: ['Chicken Biryani'] },
  { name: 'North Feast', dishes: ['Butter Chicken'] },
];
export default function Homepage({ navigation }) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [active, setActiveIcon] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Food');
  const [modalInput, setModalInput] = useState('');
  const placeholderItems = ['Atta', 'Mango', 'Paneer', 'Pizza', 'Biryani','Icecream', 'Burger','Pasta','Somosa','Taccos','Rolls','Chocolate','Cake'];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
   useEffect(() => {
  const interval = setInterval(() => {
    setPlaceholderIndex(prev => (prev + 1) % placeholderItems.length);
  }, 1000); // changes every 1 second

  return () => clearInterval(interval); // cleanup on unmount
}, []);

  const Data = [{ id: 1, name1: 'FOOD DELIVERY', name2: 'MAAAAD DEALS', buttontxt: 'LIVE NOW', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5t0Tod1qGp3mmAvZV-_VVFutMGXLFkLW6Qw&s', screen: 'tabfood' },
  { id: 2, name1: 'DINEOUT', name2: 'EAT OUT & SAVE MORE', buttontxt: 'UP TO 50% OFF', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQViovBOerMamv4J5zMiKnAkJKw7e29Vz3q5Q&s', screen: 'Dineout' },
  { id: 3, name1: 'Card', name2: 'CAN PAY FROM HDFC', buttontxt: 'UP TO 30% OFF', imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYfHlVxRj8dzptCqQp6qyWItAKM2unoFJNz3-4oTp2eopx5Eg82BbfINZ4NwHWptcEDBA&usqp=CAU', screen: 'Hdfccreditcard' }
  ];
  const showResults = modalInput.trim().length >= 3;
  const filteredFood = showResults
    ? sampleFoodItems.filter(item =>
      item.toLowerCase().includes(modalInput.toLowerCase())
    )
    : [];

  const filteredRestaurants = showResults
    ? sampleRestaurants.filter(res =>
      res.dishes.some(d =>
        d.toLowerCase().includes(modalInput.toLowerCase())
      )
    )
    : [];

  const renderitem = ({ item, navigation }) => {
    return (
      <TouchableOpacity onPress={() => navigation.navigate(item.screen)} style={{ marginLeft: 10, marginTop: 20 }}>
        <Card style={{ width: 170, margin: 10, marginTop: 10, height: 150, backgroundColor: 'white' }}>
          <Card.Content style={{ paddingBottom: 0 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.name1}</Text>
            <Text style={{ fontSize: 11, marginBottom: 8 }}>{item.name2}</Text>
          </Card.Content>
          <Text style={{ marginLeft: 15, color: MD2Colors.orange600, fontWeight: 'bold' }}>{item.buttontxt}</Text>
          <Card.Cover style={{ height: 67, width: 105, marginLeft: 65, borderRadius: 15 }} source={{ uri: item.imgUrl }} />
        </Card>
      </TouchableOpacity>
    );
  }
  const showAlert = () => {
    Alert.alert(
      "Allow Microphone Access for Voice Search",
      "It'll helps us translate your voice to search within Swiggy",
      [
        {
          text: "Deny",
          onPress: () => console.log("Microphone Access Denied"),
          style: "cancel",
        },
        {
          text: "Allow",
          onPress: () => console.log("Microphone Access Allowed"),
          style: "default",
        }
      ],
      { cancelable: true }
    );
  };
  return (
    <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
      <LinearGradient colors={[MD2Colors.white, MD2Colors.orange300]} style={{ width: '100%', height: 110, paddingTop: 40, paddingHorizontal: 15, justifyContent: 'space-between' }} start={{ x: 0, y: 0.2 }} end={{ x: 1, y: 1.5 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.navigate('Addressscreen')} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Icons name="navigation-variant" size={24} color={MD2Colors.orange300} />
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.black }}>Ram Nagar</Text>
            <IconButton icon="chevron-down" size={24} iconColor={MD2Colors.grey600} style={{ right: 10 }} />
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, top: 10 }}>
            <TouchableOpacity style={{ borderRadius: 22, overflow: 'hidden', left: 10 }} onPress={() => navigation.navigate('Buyone')}>
              <LinearGradient colors={[MD2Colors.orange500, MD2Colors.pink600]} style={{ borderRadius: 22 }}>
                <Text style={{ fontSize: 14, fontWeight: 'bold', color: MD2Colors.white, textAlign: 'center', width: 60, height: 36, lineHeight: 36 }}>Buyone</Text>
              </LinearGradient>
            </TouchableOpacity>
            <IconButton icon="account" size={24} iconColor="white" style={{ backgroundColor: MD2Colors.orange700, borderRadius: 24, width: 55, height: 36, justifyContent: 'center', alignItems: 'center', left: 10 }} onPress={() => navigation.navigate('Profilehome')} />
          </View>
        </View>
        <Text style={{ fontSize: 15, color: MD2Colors.grey600, bottom: 10 }}>Rednam Garden Near Pydah Deg...</Text>
      </LinearGradient>
      <Searchbar placeholder={`Search for '${placeholderItems[placeholderIndex]}'`} onChangeText={setSearchQuery} value={searchQuery} onFocus={() => setModalVisible(true)} style={{ borderRadius: 15, backgroundColor: MD2Colors.white, width: 390, alignSelf: 'center', borderColor: "grey", borderWidth: 1, marginTop: 20 }} />
      <IconButton icon="microphone" size={24} iconColor={MD2Colors.orange500} style={{ marginLeft: 360, bottom: 55 }} onPress={showAlert}></IconButton>
      <ScrollView>
        <Modal
          animationType="slide"
          transparent
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          {/* Overlay to dismiss on background tap */}
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' }} />
          </TouchableWithoutFeedback>

          {/* Modal content */}
          <View
            style={{
              backgroundColor: 'white',
              padding: 16,
              borderBottomLeftRadius: 15,
              borderBottomRightRadius: 15,
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
            }}
          >
            {/* Header row: back arrow + text */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <IconButton icon="arrow-left" size={24} onPress={() => setModalVisible(false)} />
              <Text style={{ fontSize: 16, fontWeight: '500' }}>
                Search for dishes, restaurants & groceries
              </Text>
            </View>

            {/* Input row with mic */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: 'grey',
                borderWidth: 1,
                borderRadius: 10,
                paddingHorizontal: 8,
              }}
            >
              <TextInput
                style={{ flex: 1, height: 40 }}
                value={modalInput}
                onChangeText={setModalInput}
                placeholder="Try 'Food'"
              />
              <IconButton icon="microphone" size={24} iconColor={MD2Colors.orange500} onPress={showAlert}></IconButton>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 16 }}>
              {['Food', 'Dineout'].map(tab => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={{
                    flex: 1,
                    borderBottomWidth: 2,
                    borderBottomColor: activeTab === tab ? 'black' : 'transparent',
                    paddingVertical: 8,
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontWeight: activeTab === tab ? 'bold' : 'normal' }}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Search Results */}
            {showResults && (
              <View style={{ marginTop: 16, flex: 1 }}>
                {activeTab === 'Food' ? (
                  <FlatList
                    data={filteredFood}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => <Text style={{ paddingVertical: 8 }}>{item}</Text>}
                    ListEmptyComponent={<Text>No matching food found</Text>}
                  />
                ) : (
                  <FlatList
                    data={filteredRestaurants}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => <Text style={{ paddingVertical: 8 }}>{item.name}</Text>}
                    ListEmptyComponent={<Text>No matching restaurants found</Text>}
                  />
                )}
              </View>
            )}
          </View>
        </Modal>
        <View style={{ alignItems: 'flex-start', margin: 20, gap: 5 }}>
          <Text style={{ color: MD2Colors.black, fontSize: 17 }}>Hey, welcome back.</Text>
          <Text style={{ color: MD2Colors.black, fontSize: 25, fontWeight: 'bold' }}>Let's Swiggy again!</Text>
        </View>
        <FlatList data={Data} renderItem={({ item }) => renderitem({ item, navigation })} keyExtractor={(item) => item.id.toString()} numColumns={2} />
        <View style={{ backgroundColor: MD2Colors.grey100, marginTop: 25 }}>
          <View style={{ marginTop: 95, marginLeft: 25, textAlign: 'left' }}>
            <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold' }}>Live</Text>
            <Text style={{ color: MD2Colors.grey600, fontSize: 85, fontWeight: 'bold', marginBottom: 30 }}>it up!</Text>
          </View>
          <Text style={{ color: MD2Colors.grey500, fontSize: 16, marginLeft: 25, marginBottom: 80 }}>Carfted with Love in Begaluru, India</Text>
        </View>
      </ScrollView>
      {/* <View style={{flexDirection:'row',justifyContent:'space-around',marginVertical:20}}>
        <TouchableOpacity style={{flexDirection:"column"}} onPress={()=>{
          navigation.navigate('Homepage');
          setActiveIcon('home')}}>
          <IconButton icon="home" size={30}  iconColor={active==='home' ? MD2Colors.orange900 : MD2Colors.grey800}/>
          <Text style={{color:active==='home'? MD2Colors.orange900 : MD2Colors.grey800,left:10}}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{flexDirection:"column"}} onPress={()=>{
          navigation.navigate('Food');
          setActiveIcon('food-outline')}}>
          <IconButton icon="food-outline" size={30} iconColor={active==='food-outline' ? MD2Colors.orange900 : MD2Colors.grey800}/>
          <Text style={{color:active==='food-outline' ? MD2Colors.orange900 : MD2Colors.grey800,left:10}}>Food</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{flexDirection:"column"}} onPress={()=>{
          navigation.navigate('Dineout');
          setActiveIcon('table-chair')}}>
          <IconButton icon="table-chair" size={30} iconColor={active==='table-chair' ? MD2Colors.orange900 : MD2Colors.grey800}/>
          <Text style={{color:active==='table-chair' ? MD2Colors.orange900 : MD2Colors.grey800,left:5}}>Dineout</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{flexDirection:"column"}} onPress={()=>{
          navigation.navigate('Hdfccreditcard');
          setActiveIcon('card-outline')}}>
          <IconButton icon="card-outline" size={30} iconColor={active==='card-outline' ? MD2Colors.orange900 : MD2Colors.grey800}/>
          <Text style={{color:active==='card-outline' ? MD2Colors.orange900 : MD2Colors.grey800,left:13}}>Card</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{flexDirection:"column"}} onPress={()=>{
          navigation.navigate('Reorder');
          setActiveIcon('cart-outline')}}>
          <IconButton icon="cart-outline" size={30} iconColor={active==='cart-outline' ? MD2Colors.orange900 : MD2Colors.grey800}/>
          <Text style={{color:active==='cart-outline' ? MD2Colors.orange900 : MD2Colors.grey800,left:5}}>Reorder</Text>
        </TouchableOpacity>
      </View> */}
    </View>
  );
}
