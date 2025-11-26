import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import Splash from './Assests/Screens/Splash';
import Loginpageapp from './Assests/Screens/Loginpageapp';
import Homepage from './Assests/Screens/Homepage';
import Terms from './Assests/Screens/Terms';
import PrivacyPolicy from './Assests/Screens/Privacypolicy';
import Notifyalert from './Assests/Screens/Notifyalert';
import Paymentbuyone from './Assests/Screens/Paymentbuyone';
import Buyone from './Assests/Screens/Buyone';
import Walletlinkphonepe1 from './Assests/Screens/Walletlinkphonepe1';
import Walletlink2 from './Assests/Screens/Walletlink2';
import Walletlinkmobikwik1 from './Assests/Screens/Walletlinkmobikwik1';
import Walletlinkmobikwik2 from './Assests/Screens/Walletlinkmobikwik2';
import Newupiadd from './Assests/Screens/Newupiadd';
import Newcaradd from './Assests/Screens/Newcardadd';
import Payphonepeupi from './Assests/Screens/Payphonepeupi';
import Transactionpage from './Assests/Screens/Transactionpage';
import Holdonpage from './Assests/Screens/Holdonpage';
import Holdonpagefailed from './Assests/Screens/Holdonpagefailed';
import Payairtelupi from './Assests/Screens/Payairtelupi';
import Hdfcnetbankingpage from './Assests/Screens/Hdfcnetbankingpage';
import Icicinetbankingpage from './Assests/Screens/Icicinetbankingpage';
import Redeemnowpage from './Assests/Screens/Redeemnowpage';
import Conditionsredeem from './Assests/Screens/Conditionsredeem';
import Faqpage from './Assests/Screens/Faqpage';
import Audiblemembership from './Assests/Screens/Audiblemembership';
import Amazonmembership from './Assests/Screens/Amazonmembership';
import Cromamembership from './Assests/Screens/Cromamembership';
import Foxtalemembership from './Assests/Screens/Foxtalemembership';
import Gullakmembership from './Assests/Screens/Gullakmembership';
import Hamleysmembership from './Assests/Screens/Hamleysmembership';
import Lakmemembership from './Assests/Screens/Lakmemembership';
import Lenskartmembership from './Assests/Screens/Lenskartmembership';
import Multiplmembership from './Assests/Screens/Multiplmembership';
import Pumamembership from './Assests/Screens/Pumamembership';
import Thehindumembership from './Assests/Screens/Thehindumembership';
import Yatramembership from './Assests/Screens/Yatramembership';
import Youtubemembership from './Assests/Screens/Youtubemembership';
import Ourprivilegesviewall from './Assests/Screens/Ourprivilegesviewall';
import Audiblemembership1 from './Assests/Screens/Audiblemembership1';
import Amazonmembership1 from './Assests/Screens/Amazonmembership1';
import Cromamembership1 from './Assests/Screens/Cromamembership1';
import Foxtalemembership1 from './Assests/Screens/Foxtalemembership1';
import Gullakmembership1 from './Assests/Screens/Gullakmembership1';
import Hamleysmembership1 from './Assests/Screens/Hamleysmembership1';
import Lakmemembership1 from './Assests/Screens/Lakmemembership1';
import Lenskartmembership1 from './Assests/Screens/Lenskartmembership1';
import Multiplmembership1 from './Assests/Screens/Multiplmembership1';
import Thehindumembership1 from './Assests/Screens/Thehindumembership1';
import Yatramembership1 from './Assests/Screens/Yatramembership1';
import Youtubemembership1 from './Assests/Screens/Youtubemembership1';
import Helpprofile from './Assests/Screens/Helpprofile';
import Profilehome from './Assests/Screens/Profilehome';
import Swiggyonefaq from './Assests/Screens/Swiggyonefaq';
import Generalissues from './Assests/Screens/Generalissues';
import Othergeneralissues from './Assests/Screens/Othergeneralissues';
import Partneronboarding from './Assests/Screens/Partneronboarding';
import Reportsafetyemergency from './Assests/Screens/Reportsafetyemergency';
import Instamartonboarding from './Assests/Screens/Instamartonboarding';
import Legaltermsconditions from './Assests/Screens/Legaltermsconditions';
import Faqs from './Assests/Screens/Faqs';
import Swiggymoneyfaqs from './Assests/Screens/Swiggymoneyfaqs';
import Swiggydineoutfaqs from './Assests/Screens/swiggydineoutfaqs';
import Irctcfaqs from './Assests/Screens/Irctcfaqs';
import Swiggyhdfccreditfeatures from './Assests/Screens/swiggyhdfccreditfeatures';
import Swiggyhdfccreditusage from './Assests/Screens/Swiggyhdfccreditusage';
import Swiggyupifaqs from './Assests/Screens/Swiggyupifaqs';
import Emifaqs from './Assests/Screens/Emifaqs';
import Faqsstudentsrewards from './Assests/Screens/Faqsstudentsrewards';
import Faqscorporaterewards from './Assests/Screens/Faqscorporaterewards';
import Antidiscrimination from './Assests/Screens/Antidiscrimination';
import Swiggyscenesfaqs from './Assests/Screens/Swiggyscenesfaqs';
import Editprofile from './Assests/Screens/Editprofile';
import Hdfccreditcard from './Assests/Screens/Hdfccreditcard';
import Myvouchers from './Assests/Screens/Myvouchers';
import Accountstatements from './Assests/Screens/Accountstatements';
import Favourites from './Assests/Screens/Favourites';
import Restaurants from './Assests/Screens/Restaurants';
import Corporaterewards from './Assests/Screens/Corporaterewards';
import Studentsrewards from './Assests/Screens/Studentsrewards';
import Myeatlists from './Assests/Screens/Myeatlists';
import Addresses from './Assests/Screens/Addresses';
import Refundstatus from './Assests/Screens/Refundstatus';
import Paymentsmode from './Assests/Screens/Paymentsmode';
import Partnerrewards from './Assests/Screens/Partnerrewards';
import Moneyandgiftcards from './Assests/Screens/Moneyandgiftcards';
import Swiggygiftvoucher from './Assests/Screens/Swiggygiftvoucher';
import Swigymoneygcfaqs from './Assests/Screens/Swiggymoneygcfaqs';
import Howitworks from './Assests/Screens/Howitworks';
import Swiggymoneyredeemnow from './Assests/Screens/Swiggymoneyredeemnow';
import Moneyaddbalance from './Assests/Screens/Moneyaddbalance';
import Referandearn from './Assests/Screens/Referandearn';
import Myaccountreorder from './Assests/Screens/Myaccountreorder';
import Clearcart from './Assests/Screens/Clearcart';
import Rateorder from './Assests/Screens/Rateorder';
import Logoutpage from './Assests/Screens/Logoutpage';
import Async1login from './Assests/Screens/Async1login';
import Async1register from './Assests/Screens/Async1register';
import Reorder from './Assests/Screens/Reorder';
import Food from './Assests/Screens/Food';
import Bolt from './Assests/Screens/Bolt';
import Restaurantsitems from './Assests/Screens/Restaurantsitems';
import Freedelivery from './Assests/Screens/Freedelivery';
import Flatoffer from './Assests/Screens/Flatoffer';
import Foodtrain from './Assests/Screens/Foodtrain';
import Dineout from './Assests/Screens/Dineout';
import Dineoutoffer from './Assests/Screens/Dineoutoffer';
import Dineoutoffersearch from './Assests/Screens/Dineoutoffersearch';
import Dineoutpaybill from './Assests/Screens/Dineoutpaybill';
import Booktable from './Assests/Screens/Booktable';
import Paybillnow from './Assests/Screens/Paybillnow';
import Dineoutrestaurant from './Assests/Screens/Dineoutrestaurant';
import Dineoutlocations from './Assests/Screens/Dineoutlocations';
import Dineoutcuisines from './Assests/Screens/Dineoutcuisines';
import Card5 from './Assests/Screens/Card5';
import Settings from './Assests/Screens/Settings';
import Addressscreen from './Assests/Screens/Addressscreen';
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


export default function App() {
  return (
    <Provider>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName='splash'
            screenOptions={{
              headerStyle: {
                backgroundColor: 'navy'
              },
              headerTintColor: 'white',
              headerTitleStyle: {
                fontWeight: 'bold'
              }
            }}>
            <Stack.Screen name="splash" component={Splash} options={{ headerShown: false }} />
            <Stack.Screen name="Loginpageapp" component={Loginpageapp} options={{ headerShown: false }} />
            <Stack.Screen name="Homepage" component={Homepage} options={{ headerShown: false }} />
            <Stack.Screen name="Terms" component={Terms} options={{ headerShown: false }} />
            <Stack.Screen name="Privacypolicy" component={PrivacyPolicy} options={{ headerShown: false }} />
            <Stack.Screen name="Notifyalert" component={Notifyalert} options={{ headerShown: false }} />
            <Stack.Screen name="Paymentbuyone" component={Paymentbuyone} options={{ headerShown: false }} />
            <Stack.Screen name="Buyone" component={Buyone} options={{ headerShown: false }} />
            <Stack.Screen name="Walletlinkphonepe1" component={Walletlinkphonepe1} options={{ headerShown: false }} />
            <Stack.Screen name="Walletlinkphonepe2" component={Walletlink2} options={{ headerShown: false }} />
            <Stack.Screen name="Walletlinkmobikwik1" component={Walletlinkmobikwik1} options={{ headerShown: false }} />
            <Stack.Screen name="Walletlinkmobikwik2" component={Walletlinkmobikwik2} options={{ headerShown: false }} />
            <Stack.Screen name="Transactionpage" component={Transactionpage} options={{ headerShown: false }} />
            <Stack.Screen name="Newupiadd" component={Newupiadd} options={{ headerShown: false }} />
            <Stack.Screen name="Newcardadd" component={Newcaradd} options={{ headerShown: false }} />
            <Stack.Screen name="Payphonepeupi" component={Payphonepeupi} options={{ headerShown: false }} />
            <Stack.Screen name="Holdonpage" component={Holdonpage} options={{ headerShown: false }} />
            <Stack.Screen name="Holdonpagefailed" component={Holdonpagefailed} options={{ headerShown: false }} />
            <Stack.Screen name="Payairtelupi" component={Payairtelupi} options={{ headerShown: false }} />
            <Stack.Screen name="Hdfcnetbankingpage" component={Hdfcnetbankingpage} options={{ headerShown: false }} />
            <Stack.Screen name="Icicinetbankingpage" component={Icicinetbankingpage} options={{ headerShown: false }} />
            <Stack.Screen name="Redeemnowpage" component={Redeemnowpage} options={{ headerShown: false }} />
            <Stack.Screen name="Conditionsredeem" component={Conditionsredeem} options={{ headerShown: false }} />
            <Stack.Screen name="Faqpage" component={Faqpage} options={{ headerShown: false }} />
            <Stack.Screen name="Audiblemembership" component={Audiblemembership} options={{ headerShown: false }} />
            <Stack.Screen name="Amazonmembership" component={Amazonmembership} options={{ headerShown: false }} />
            <Stack.Screen name="Cromamembership" component={Cromamembership} options={{ headerShown: false }} />
            <Stack.Screen name="Foxtalemembership" component={Foxtalemembership} options={{ headerShown: false }} />
            <Stack.Screen name="Gullakmembership" component={Gullakmembership} options={{ headerShown: false }} />
            <Stack.Screen name="Hamleysmembership" component={Hamleysmembership} options={{ headerShown: false }} />
            <Stack.Screen name="Lakmemembership" component={Lakmemembership} options={{ headerShown: false }} />
            <Stack.Screen name="Lenskartmembership" component={Lenskartmembership} options={{ headerShown: false }} />
            <Stack.Screen name="Multiplmembership" component={Multiplmembership} options={{ headerShown: false }} />
            <Stack.Screen name="Pumamembership" component={Pumamembership} options={{ headerShown: false }} />
            <Stack.Screen name="Thehindumembership" component={Thehindumembership} options={{ headerShown: false }} />
            <Stack.Screen name="Yatramembership" component={Yatramembership} options={{ headerShown: false }} />
            <Stack.Screen name="Youtubemembership" component={Youtubemembership} options={{ headerShown: false }} />
            <Stack.Screen name="Ourprivilegesviewall" component={Ourprivilegesviewall} options={{ headerShown: false }} />
            <Stack.Screen name="Audiblemembership1" component={Audiblemembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Amazonmembership1" component={Amazonmembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Cromamembership1" component={Cromamembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Foxtalemembership1" component={Foxtalemembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Gullakmembership1" component={Gullakmembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Hamleysmembership1" component={Hamleysmembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Lakmemembership1" component={Lakmemembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Lenskartmembership1" component={Lenskartmembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Multiplmembership1" component={Multiplmembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Thehindumembership1" component={Thehindumembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Yatramembership1" component={Yatramembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Youtubemembership1" component={Youtubemembership1} options={{ headerShown: false }} />
            <Stack.Screen name="Helpprofile" component={Helpprofile} options={{ headerShown: false }} />
            <Stack.Screen name="Profilehome" component={Profilehome} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggyonefaq" component={Swiggyonefaq} options={{ headerShown: false }} />
            <Stack.Screen name="Generalissues" component={Generalissues} options={{ headerShown: false }} />
            <Stack.Screen name="Othergeneralissues" component={Othergeneralissues} options={{ headerShown: false }} />
            <Stack.Screen name="Partneronboarding" component={Partneronboarding} options={{ headerShown: false }} />
            <Stack.Screen name="Reportsafetyemergency" component={Reportsafetyemergency} options={{ headerShown: false }} />
            <Stack.Screen name="Instamartonboarding" component={Instamartonboarding} options={{ headerShown: false }} />
            <Stack.Screen name="Legaltermsconditions" component={Legaltermsconditions} options={{ headerShown: false }} />
            <Stack.Screen name="Faqs" component={Faqs} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggymoneyfaqs" component={Swiggymoneyfaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggydineoutfaqs" component={Swiggydineoutfaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Irctcfaqs" component={Irctcfaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggyhdfccreditfeatures" component={Swiggyhdfccreditfeatures} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggyhdfccreditusage" component={Swiggyhdfccreditusage} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggyupifaqs" component={Swiggyupifaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Emifaqs" component={Emifaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggyscenesfaqs" component={Swiggyscenesfaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Faqsstudentsrewards" component={Faqsstudentsrewards} options={{ headerShown: false }} />
            <Stack.Screen name="Faqscorporaterewards" component={Faqscorporaterewards} options={{ headerShown: false }} />
            <Stack.Screen name="Antidiscrimination" component={Antidiscrimination} options={{ headerShown: false }} />
            <Stack.Screen name="Editprofile" component={Editprofile} options={{ headerShown: false }} />
            <Stack.Screen name="Hdfccreditcard" component={Hdfccreditcard} options={{ headerShown: false }} />
            <Stack.Screen name="Myvouchers" component={Myvouchers} options={{ headerShown: false }} />
            <Stack.Screen name="Accountstatements" component={Accountstatements} options={{ headerShown: false }} />
            <Stack.Screen name="Favourites" component={Favourites} options={{ headerShown: false }} />
            <Stack.Screen name="Restaurants" component={Restaurants} options={{ headerShown: false }} />
            <Stack.Screen name="Corporaterewards" component={Corporaterewards} options={{ headerShown: false }} />
            <Stack.Screen name="Studentsrewards" component={Studentsrewards} options={{ headerShown: false }} />
            <Stack.Screen name="Myeatlists" component={Myeatlists} options={{ headerShown: false }} />
            <Stack.Screen name="Addresses" component={Addresses} options={{ headerShown: false }} />
            <Stack.Screen name="Refundstatus" component={Refundstatus} options={{ headerShown: false }} />
            <Stack.Screen name="Paymentsmode" component={Paymentsmode} options={{ headerShown: false }} />
            <Stack.Screen name="Partnerrewards" component={Partnerrewards} options={{ headerShown: false }} />
            <Stack.Screen name="Moneyandgiftcards" component={Moneyandgiftcards} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggygiftvoucher" component={Swiggygiftvoucher} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggymoneygcfaqs" component={Swigymoneygcfaqs} options={{ headerShown: false }} />
            <Stack.Screen name="Howitworks" component={Howitworks} options={{ headerShown: false }} />
            <Stack.Screen name="Swiggymoneyredeemnow" component={Swiggymoneyredeemnow} options={{ headerShown: false }} />
            <Stack.Screen name="Referandearn" component={Referandearn} options={{ headerShown: false }} />
            <Stack.Screen name="Moneyaddbalance" component={Moneyaddbalance} options={{ headerShown: false }} />
            <Stack.Screen name="Myaccountreorder" component={Myaccountreorder} options={{ headerShown: false }} />
            <Stack.Screen name="Clearcart" component={Clearcart} options={{ headerShown: false }} />
            <Stack.Screen name="Rateorder" component={Rateorder} options={{ headerShown: false }} />
            <Stack.Screen name="Logoutpage" component={Logoutpage} options={{ headerShown: false }} />
            <Stack.Screen name="Async1login" component={Async1login} options={{ headerShown: false }} />
            <Stack.Screen name="Async1register" component={Async1register} options={{ headerShown: false }} />
            <Stack.Screen name="Reorder" component={Reorder} options={{ headerShown: false }} />
            <Stack.Screen name="Food" component={Food} options={{ headerShown: false }} />
            <Stack.Screen name="Bolt" component={Bolt} options={{ headerShown: false }} />
            <Stack.Screen name="Restaurantsitems" component={Restaurantsitems} options={{ headerShown: false }} />
            <Stack.Screen name="Freedelivery" component={Freedelivery} options={{ headerShown: false }} />
            <Stack.Screen name="Flatoffer" component={Flatoffer} options={{ headerShown: false }} />
            <Stack.Screen name="Foodtrain" component={Foodtrain} options={{ headerShown: false }} />
            <Stack.Screen name="Dineout" component={Dineout} options={{ headerShown: false }} />
            <Stack.Screen name="Dineoutoffer" component={Dineoutoffer} options={{ headerShown: false }} />
            <Stack.Screen name="Dineoutoffersearch" component={Dineoutoffersearch} options={{ headerShown: false }} />
            <Stack.Screen name="Dineoutpaybill" component={Dineoutpaybill} options={{ headerShown: false }} />
            <Stack.Screen name="Booktable" component={Booktable} options={{ headerShown: false }} />
            <Stack.Screen name="Paybillnow" component={Paybillnow} options={{ headerShown: false }} />
            <Stack.Screen name="Dineoutrestaurant" component={Dineoutrestaurant} options={{ headerShown: false }} />
            <Stack.Screen name="Dineoutlocations" component={Dineoutlocations} options={{ headerShown: false }} />
            <Stack.Screen name="Dineoutcuisines" component={Dineoutcuisines} options={{ headerShown: false }} />
            <Stack.Screen name="Card5" component={Card5} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={Settings} options={{ headerShown: false }} />
            <Stack.Screen name="Addressscreen" component={Addressscreen} options={{ headerShown: false }} />
            <Stack.Screen name="main" component={TabStackNav} options={{ headerShown: false }} />
            <Stack.Screen name="tabfood" component={TabStackfood} options={{ headerShown: false }} />

          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
};

const TabStackNav = () => {
  return (
    <Tab.Navigator
      //initialRouteName="Splash"
      screenOptions={{
        tabBarShowLabel: true,  // Hide tab label
        tabBarActiveTintColor: '#FC8019',
        tabBarInactiveTintColor: '#676765',
        tabBarStyle: {
          position: 'absolute',
          height: 69,
          paddingTop: 13,
          backgroundColor: 'white',
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          borderRadius: 30,
          borderWidth: 1,
          borderColor: 'lightgray',
          bottom: 15,
          margin: 10
        },
        tabBarItemStyle: {
          borderRadius: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Homepage}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="home-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Food"
        component={Food}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="food-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Dineout"
        component={Dineout}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="table-chair" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Card"
        component={Hdfccreditcard}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="card-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Reorder"
        component={Reorder}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="cart-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const TabStackfood = () => {
  return (
    <Tab.Navigator
      //initialRouteName="Food"
      screenOptions={{
        tabBarShowLabel: true,  // Hide tab label
        tabBarActiveTintColor: '#FC8019',
        tabBarInactiveTintColor: '#676765',
        tabBarStyle: {
          position: 'absolute',
          height: 69,
          paddingTop: 13,
          backgroundColor: 'white',
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          borderRadius: 30,
          borderWidth: 1,
          borderColor: 'lightgray',
          bottom: 15,
          margin: 10
        },
        tabBarItemStyle: {
          borderRadius: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Homepage}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="home-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Food"
        component={Food}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="food-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Bolt"
        component={Bolt}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="table-chair" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Card"
        component={Hdfccreditcard}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="card-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
      <Tab.Screen
        name="Reorder"
        component={Reorder}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="cart-outline" size={34} color={focused ? '#FC8019' : '#676765'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
