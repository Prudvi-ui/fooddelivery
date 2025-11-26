import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
export default function Bolt({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [value, setValue] = useState('');
  const Data = [
    { id: 1, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR-MRygFRD3VidMHxnj_80MP3U3VR_Q4AJKw&s', tex: 'Specials' },
    { id: 2, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnYro54QOqJWN-600MxV_CkuR2zlsFLvq-LSSvHxfN5FYvdeoL2RjNpLT4OERjsM_mzOw&usqp=CAU', tex: 'Biryani' },
    { id: 3, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-rrszacwG4Vl190ONLbx4MXVQ32p_mghhor3Xc5GbB5bRxBQVj7x0n5eXCkQ1vbZp4sc&usqp=CAU', tex: 'Cakes' },
    { id: 4, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZVnPr3rp3n6VwPjYNfgtmIVUT4LKPTbIZpopTA1jJa0bqCE5Ptb1ekfBfrkPdQ3tRrZg&usqp=CAU', tex: 'South Indian' },
    { id: 5, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfnsRqUoCR9l9KyggurHkLSneR6eH4t1n8QQ&s', tex: 'Shake' },
    { id: 6, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdApL518KfCl3R-DdEoHV6CspSarH-GbWU6rwgFLu5gmo3oDwo9WBBu-WEvo8Vo3i7HdU&usqp=CAU', tex: 'North Indian' },
    { id: 7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSflqgl4QMO5Y5sx2iO8erRxPbeoaJMj5IW2pPc-9tV7i7ejUOnd_Rf-95OkelqDoHvxjc&usqp=CAU', tex: 'Ice Cream' },
    { id: 8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU61Eq2XO7JfJnxl_aCSaquY7TtDYc8Pk39hff_7fRfEdxFKSpnVjHqRDD45tQBN6J6U4&usqp=CAU', tex: 'Burgers' },
    { id: 9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6JoIt-SI4Zm6DsXuhqwhB0GjfqpXXh5dITQ&s', tex: 'Pizzas' },
    { id: 10, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn2Pq97D7oJsCtzSZikqyNjYnbctkXgA8muQ&s', tex: 'Rasmalai' },
    { id: 11, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBpy1I_JS5clDMyWtNlTd5ewOt0YxcdfLNfw&s', tex: 'Salad' },
    { id: 12, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTrqAcrg3nStj3bf8pupMPsT25GdfAAZUMLg&s', tex: 'Dosa' },
    { id: 13, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZTKOMDl_YfD0t2HtxZoO-Kky4AgvjK31v_2y0CwsEN40lXdQ1WvQiStzbnDM0NM9I0rA&usqp=CAU', tex: 'Shawarma' },
    { id: 14, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE5R_a8UaWkqeHY_eR1_wxLjhDIpGqRjhWJvfMiIuQvnidND0NpubM4s_mYY9O1rCJ6Gk&usqp=CAU', tex: 'Rolls' },
    { id: 15, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmmHNiPEGkXJx25kt7G3fTcvRraU0cp2qwGKvX6QUfz5N9C0jTX1AO_M0StlqYhC7vYiU&usqp=CAU', tex: 'Idli' },
    { id: 16, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEdbemIuDccPfY9Jb9bj8hr1vc5dCvKCKvPw&s', tex: 'Paratha' },
    { id: 17, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2m83yPLcR9kAS2YLi7oHvDmuslHLf357-evchAGb3FiAx2ufQQcQ0vn30FspcbijShoQ&usqp=CAU', tex: 'Noodles' },
    { id: 18, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8GeDUueYUa-OnHU2rZJ-pNTlOSmowmEj4Zjp-fyQd4-ndRI5lxM5jU2cpwVM-CJHaeY4&usqp=CAU', tex: 'Pasta' },
    { id: 19, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpsuHiDQBDWYjV8WIJi_wYY8z7mnwTkVAoYPR8DDXCZnRFp6n8Lo-KW9A71cI-vM4mFaM&usqp=CAU', tex: 'Bath' },
    { id: 20, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsUDBkaJsGG77TCVMktIUHe25qzNwTh4SbtrhmsJSpWu_yWgy1yAMoFfum7FIiGA14e18&usqp=CAU', tex: 'Chinese' },
  ];
  const renderitem = ({ item }) => {
    return (
      <View style={{ alignItems: 'center', marginRight: 15 }}>
        <Image source={{ uri: item.image }} style={{ borderRadius: 50, height: 50, width: 50 }} />
        <Text style={{ fontSize: 14, marginTop: 5, fontWeight: '600' }}>{item.tex}</Text>
      </View>
    );
  }
  const applyFilter = () => {
    setModalVisible(false);
    console.log('Selected:', value);
  };

  const clearFilter = () => {
    setValue('');
  };
  const restaurants = [
    {
      id: '1',
      name: 'Zaitoon Multicuisine',
      rating: '4.5',
      reviews: '1,820',
      time: '30 mins',
      discount: '₹80 off above ₹299',
      items: [
        { id: 'item1', name: 'Grilled Chicken', price: 320, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu3faXvB1LAQQ3qmQEVgAlnoqyqbdmKODW2uxpA3arZtPcV7Mm-vQx2k6C1Cd1tueSqfg&usqp=CAU' },
        { id: 'item2', name: 'Tandoori Platter', price: 410, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVfSbCMxZKP8V9v4HtcCjKcgJuf1xPSR3hlenD-5XlLd84hQwdd7pQBzhUpHSDLroXQgo&usqp=CAU' },
        { id: 'item3', name: 'Fish Finger', price: 260, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4iv5NRBig6yxP6oWSpO4IDs6KFCqdOrtVEg&s' },
        { id: 'item4', name: 'Butter Chicken', price: 350, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0EytNjoJ_NIlex2ilqm8CJ8DIG5o-Wd6PbA&s' },
        { id: 'item5', name: 'Hummus with Pita', price: 180, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1POnofqwjG44bcjKXdee_VrBwJMoOcJ-X6A&s' },
        { id: 'item6', name: 'Falafel', price: 200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx646EnO8ftUp36_MaYV-vf-W1FFbZ5XX-xQ&s' },
      ],
    },
    {
      id: '2',
      name: 'Empire Restaurant',
      rating: '4.1',
      reviews: '2,300',
      time: '25 mins',
      discount: '₹60 off above ₹249',
      items: [
        { id: 'item1', name: 'Chicken Shawarma', price: 160, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5pyyg26LDsHYuE9uYWZba53Npel_LvyifGA&s' },
        { id: 'item2', name: 'Kabab Platter', price: 450, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTygmgBMaZMU1gz9AqRzqYIZUElevOlfR-KOw&s' },
        { id: 'item3', name: 'Grilled Prawns', price: 380, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHkXZsLTyr60vYfM6Dan_wHdMNFymyUTuTEw&s' },
        { id: 'item4', name: 'Mutton Seekh Kebab', price: 350, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXTtyp32Zjert46Rtx5xnq3fvx4uA5OgkSYw&s' },
        { id: 'item5', name: 'Shawarma Roll', price: 250, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsFZUPTYglgFZq85JGuwyf9Q1DFA4QxvB5zg&s' },
        { id: 'item6', name: 'Samosa', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqLUT_UOs6ebURDGLMueP15Cg7rhvZbxUdwQ&s' },
      ],
    },
    {
      id: '3',
      name: 'Nandhana Palace',
      rating: '4.4',
      reviews: '1,750',
      time: '22 mins',
      discount: '₹70 off above ₹299',
      items: [
        { id: 'item1', name: 'Andhra Chicken Curry', price: 270, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNPa4Hfe_WUFPXhYBjq8l0XfbDZZvm70jI7Q&s' },
        { id: 'item2', name: 'Guntur Biryani', price: 300, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp9LwZFB4zDu_wwNTu0gBdorL3UY4umowHOQ&s' },
        { id: 'item3', name: 'Chilli Chicken', price: 240, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjLVBceq-NGBalVMV898DMHNvWVKJo1GKGUA&s' },
        { id: 'item4', name: 'Mutton Korma', price: 380, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-9GYfEb0K7n4C8Q6Mr6EC8v7d4qI1B2QsEw&s' },
        { id: 'item5', name: 'Veg Pulao', price: 210, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRImMenoGdSyoUVKqbXT_oY3PCoR_f7_fPGEg&s' },
        { id: 'item6', name: 'Tandoori Roti', price: 50, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzqYgVyyUpTt6bx-xkHK8mw2MhDb-3YQpBLA&s' },
      ],
    },
    {
      id: '4',
      name: 'Meghana Foods',
      rating: '4.6',
      reviews: '3,100',
      time: '28 mins',
      discount: '₹100 off above ₹349',
      items: [
        { id: 'item1', name: 'Special Biryani', price: 420, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZY5OzGPlX96vc6wofEY8MrBif6wEPt4ThNw&s' },
        { id: 'item2', name: 'Paneer Butter Masala', price: 250, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU2GVSX6yMjCLHtHBaQwyqjUw1rkC1sF9H8g&s' },
        { id: 'item3', name: 'Mutton Biryani', price: 460, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxZMF2wlD42A1zScaCIgH_y8-UaQ9YyC7EkQ&s' },
        { id: 'item4', name: 'Dal Makhani', price: 200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMS3aHt2uLVlowT3LyOsjLzGXyxvtDaG6jsw&s' },
        { id: 'item5', name: 'Aloo Gobi', price: 180, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Xo0vXS_W2D9RyIALIucHc9956dSWLCPg1Q&s' },
        { id: 'item6', name: 'Butter Naan', price: 70, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRju35j-Dc0_e_pKjWwcyYVRaaBq2VCMqRASg&s' },
      ],
    },
    {
      id: '5',
      name: 'Karachi Bakery & Foods',
      rating: '4.0',
      reviews: '900',
      time: '18 mins',
      discount: '₹40 off above ₹199',
      items: [
        { id: 'item1', name: 'Chicken Puff', price: 90, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi0NSUUdPNJKWZZwlaporQVdN1IFTeqxbitw&s' },
        { id: 'item2', name: 'Paneer Roll', price: 120, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSmsUMGgA5VH7KIO8_0Luzd6K9fn33SX3jFA&s' },
        { id: 'item3', name: 'Veg Pizza', price: 180, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWHAfbFGXzsDD-ifaMJ5Y2zytim5r5_KzXiA&s' },
        { id: 'item4', name: 'Chocolate Pastry', price: 110, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq2gaygC8xJJSyCjn021Yem7AdW9PU5XQygA&s' },
        { id: 'item5', name: 'Fruit Cake', price: 150, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVju6O2s0gEvk41x4FleE0WmHvmKjjAkrFIQ&s' },
        { id: 'item6', name: 'Croissant', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOq3I4sXY5DaweIfxYjuAQUjldstJKxqtfA&s' },
      ],
    },
    {
      id: '6',
      name: 'Barbeque Nation',
      rating: '4.3',
      reviews: '2,700',
      time: '35 mins',
      discount: '₹120 off above ₹499',
      items: [
        { id: 'item1', name: 'BBQ Chicken Wings', price: 310, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWLC4iAaWsOalIaa_yirkxaijSacB-vkDYww&s' },
        { id: 'item2', name: 'Grilled Paneer', price: 290, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN0086jrA7GZKVsfSwdvpu47DXXhOsqaLzLg&s' },
        { id: 'item3', name: 'Veg Grill Combo', price: 350, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0gY47iYGNO4TqB8t1IyzP4D1xf4Bn76yNTw&s' },
        { id: 'item4', name: 'Fish Tikka', price: 320, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMEJm2m7O7eVw0eI4Ayvv2y-rg8jyjjYOK5w&s' },
        { id: 'item5', name: 'Mutton Seekh Kebab', price: 360, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUAiskuCu8tI3J7_S6BvfM1A7HcQPZrdMbqA&s' },
        { id: 'item6', name: 'Chili Paneer', price: 280, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfnn9Y-szcQQH34snZLlLuQ6M3pKaK_n7zcA&s' },
      ],
    },
    {
      id: '7',
      name: 'Chutneys Veg',
      rating: '4.2',
      reviews: '1,050',
      time: '20 mins',
      discount: '₹50 off above ₹250',
      items: [
        { id: 'item1', name: 'Masala Dosa', price: 160, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3CSSIjvfZXgL_MILx2_58hR1e7VtypQPFOA&s' },
        { id: 'item2', name: 'Pesarattu', price: 140, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0X3JfY0GV02aJBCJjKCWllzSr0bS-GuJ2Fw&s' },
        { id: 'item3', name: 'Idli Vada Combo', price: 100, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRgh-xABZXV3mha70PP-061Gtx2CxaUXVgXg&s' },
        { id: 'item4', name: 'Rava Dosa', price: 170, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcB65vTPvWrMKGMJCmHpK1qIpqX4TznWRG4A&s' },
        { id: 'item5', name: 'Upma', price: 120, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb2ws6i_J_VcCKIIJHkmQZg5JCKT0yf5mEJQ&s' },
        { id: 'item6', name: 'Pongal', price: 150, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3eNhcnvDX182AwdFCgtQJdyOZix0eASjjOw&s' },
      ],
    },
    {
      id: '8',
      name: 'Rayalaseema Ruchulu',
      rating: '4.4',
      reviews: '980',
      time: '26 mins',
      discount: '₹70 off above ₹299',
      items: [
        { id: 'item1', name: 'Ragi Sangati & Chicken Curry', price: 320, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN3cFqgCDX08U4ZsV5YkKR5dpXpJzE7XB-Og&s' },
        { id: 'item2', name: 'Natu Kodi Pulusu', price: 340, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz_rfr2F-jU2ukWqhIvLKcJI_e29ZZtLVGDw&s' },
        { id: 'item3', name: 'Prawn Fry', price: 390, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmwZ9AVI-dPw0NqmfdAQ6XCneEFFxF4ejwTQ&s' },
        { id: 'item4', name: 'Mutton Kebab', price: 410, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJaxTkKACm6_DzfRcRihgW6fweiC_rxIYA1A&s' },
        { id: 'item5', name: 'Veg Biryani', price: 280, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyikTL-_1SrgfRaHHfjr6VUzompzSm8VGjvw&s' },
        { id: 'item6', name: 'Chapati', price: 30, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcM8Q-a2DwOQlniYzOEVdJYa8OtgH2L9x5_Q&s' },
      ],
    },
    {
      id: '9',
      name: 'Mandar Restaurant',
      rating: '4.1',
      reviews: '600',
      time: '24 mins',
      discount: '₹30 off above ₹150',
      items: [
        { id: 'item1', name: 'Fish Curry Rice', price: 270, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2zSX764MoIR0MDm09cTBEb26F6rT83aY8PA&s' },
        { id: 'item2', name: 'Mutton Khichda', price: 330, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiYbuFKCDoAQJ3z5zDf4xJ0zrUD9zZE45Z0g&s' },
        { id: 'item3', name: 'Egg Masala', price: 150, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXpexVLcq2RJfp9WOyPYS3fAaNbJzi1gO-XQ&s' },
        { id: 'item4', name: 'Prawn Masala', price: 350, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCIP4P-XxpP_ezYITZHpBe9b6LQFjOqlhBlg&s' },
        { id: 'item5', name: 'Chicken Masala', price: 280, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiCqFp8VLcFGiGBwRn-5WDesfa5VMIIVVefQ&s' },
        { id: 'item6', name: 'Naan', price: 40, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVj-hw7zYmRLwtig45oJ6HltIx-QF7auKdRA&s' },
      ],
    },
    {
      id: '10',
      name: 'Bawarchi Hyderabad',
      rating: '4.5',
      reviews: '3,400',
      time: '22 mins',
      discount: '₹90 off above ₹299',
      items: [
        { id: 'item1', name: 'Bawarchi Chicken Biryani', price: 399, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlfdsi9ySshzgg6sGr0SRlXJtNcN8onXw4Qg&s' },
        { id: 'item2', name: 'Double Ka Meetha', price: 90, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaphz3KPERT2UD0TbBo9mby2519YVwavQ_SQ&s' },
        { id: 'item3', name: 'Tangdi Kebab', price: 260, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl9gYaI7UvKw6uSCnQ9V1ny1Tu5RQDwlm2cg&s' },
        { id: 'item4', name: 'Hyderabadi Mutton Biryani', price: 450, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoqWzVQPDEQ0qbJJi1lA8qIkqMYLnzayFCOw&s' },
        { id: 'item5', name: 'Sheer Kurma', price: 150, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS_atWMIY2fNOWDi4UGZcZ1sj_IoV_iMmsGw&s' },
        { id: 'item6', name: 'Gulab Jamun', price: 80, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXF3TN0NQaQO_vkZwGoIz9C-qRV7uCJnzNVQ&s' },
      ],
    },
    {
      id: '11',
      name: 'Amma Mess',
      rating: '4.2',
      reviews: '1,100',
      time: '19 mins',
      discount: '₹40 off above ₹200',
      items: [
        { id: 'item1', name: 'Sambar Rice', price: 130, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMYOAKaTgLcrQBYaWvlnzfb7HqCWmatyLTyA&s' },
        { id: 'item2', name: 'Rasam Vada', price: 110, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYRMoLMg7UQ1f1G_OrC6G8qm8-W_G1MQ4K3Q&s' },
        { id: 'item3', name: 'Curd Rice', price: 100, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz379WFwPxG6yDIiwJIss9H9dNXEvD0mjWBg&s' },
        { id: 'item4', name: 'Bisibele Bath', price: 180, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqL_ZvvMa580NZ5RM87c-BHtz8sIGG6EEffg&s' },
        { id: 'item5', name: 'Vangi Bath', price: 160, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUu8_47Do_RwbPCyMK4KUJhdwC0ncSvzGo9w&s' },
        { id: 'item6', name: 'Curd Vada', price: 90, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJPujrGtLQm73nNo32WXSuYcgLVbP6b-aSYA&s' },
      ],
    },
    {
      id: '12',
      name: 'Indian Bistro',
      rating: '4.3',
      reviews: '1,500',
      time: '30 mins',
      discount: '₹50 off above ₹250',
      items: [
        { id: 'item1', name: 'Paneer Tikka', price: 230, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjjGYqaQOPZ10dToHgIm1Km8emP8RbQIQ3ug&s' },
        { id: 'item2', name: 'Butter Chicken', price: 340, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC8rJHcxD0CvXKQkD_c_Fcu9qqI7YfZxT74Q&s' },
        { id: 'item3', name: 'Chole Bhature', price: 200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNJ8a24KSwtZB1jmZNXkKLJ-02qepPRHT70Q&s' },
        { id: 'item4', name: 'Aloo Gobi', price: 180, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwPKAPbH1u8AhNZ_YJ47PMsJ47jKpFdP2NUQ&s' },
        { id: 'item5', name: 'Methi Paratha', price: 90, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxCUk929H8iUFWql8VUb2r7lzOAxtJJ3JS8A&s' },
        { id: 'item6', name: 'Kadai Paneer', price: 280, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTarVFVd0xlpaWPa-67Cf7SNRJJZU4_w9p-7Q&s' },
      ],
    },
    {
      id: '13',
      name: 'The Grill House',
      rating: '4.7',
      reviews: '2,200',
      time: '40 mins',
      discount: '₹100 off above ₹499',
      items: [
        { id: 'item1', name: 'Grilled Chicken', price: 370, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIZMf0Iwf6tM_BT7vWz0uT2Uibu35LXCTEPQ&s' },
        { id: 'item2', name: 'BBQ Ribs', price: 450, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0bLv_RoD94pGmbPNpJWT5E2E0t1rK6Eb6gg&s' },
        { id: 'item3', name: 'Salmon Steak', price: 520, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKOtOozT5s552RIa9RHuhqiiLYl46XQkbDZw&s' },
        { id: 'item4', name: 'Vegetable Skewers', price: 230, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-uT0FXUGhcS8Eoh6HgB2pE0ipxN0LW1xvtA&s' },
        { id: 'item5', name: 'Mashed Potatoes', price: 150, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxfFpxpCbWjFPfAjKvJCGbT2115UXSmLaueg&s' },
        { id: 'item6', name: 'Grilled Veg Sandwich', price: 200, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8CtclIYO3crDPWstGqmxW1B4uVH9Ca69wfw&s' },
      ],
    },
    {
      id: '14',
      name: 'Pind Punjab',
      rating: '4.6',
      reviews: '1,800',
      time: '35 mins',
      discount: '₹80 off above ₹349',
      items: [
        { id: 'item1', name: 'Amritsari Macchi', price: 380, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzO0Kr9LGqESerHGki4Bq51i4T52TgETHLBw&s' },
        { id: 'item2', name: 'Paneer Tikka', price: 250, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlzJMFAH3tVYc5X0TZTZuWEH9LRdUBuhjIrQ&s' },
        { id: 'item3', name: 'Lassi', price: 120, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2gWHgGC1J0CygKwwhmFQslCmU7bACT2e2uA&s' },
        { id: 'item4', name: 'Tandoori Roti', price: 60, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtgGDfrZFdHhOoRVr-qGPUsdpEnRgmnuocog&s' },
        { id: 'item5', name: 'Dal Makhani', price: 210, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa0fRye39YU9oUg2raKIQz-VcNIyH1lYvyuA&s' },
        { id: 'item6', name: 'Mutton Rogan Josh', price: 420, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcbpsluFuzwfqw74_RatkEyhU1-BxozdHJJw&s' },
      ],
    },
    {
      id: '15',
      name: 'The Royal Tandoor',
      rating: '4.4',
      reviews: '2,000',
      time: '30 mins',
      discount: '₹90 off above ₹399',
      items: [
        { id: 'item1', name: 'Chicken Seekh Kebab', price: 290, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLgUsZaUaqdBS_hGKJm_qDBcGYLnqQVMimDQ&s' },
        { id: 'item2', name: 'Tandoori Paneer', price: 260, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsWWHXIAUwp_OsAhK-ooc08DPIYPdUguRr5A&s' },
        { id: 'item3', name: 'Lamb Biryani', price: 450, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbtApk1uHSdYtxYKplFY3m7KQNs9K16rQ1Ew&s' },
        { id: 'item4', name: 'Butter Chicken', price: 330, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC8rJHcxD0CvXKQkD_c_Fcu9qqI7YfZxT74Q&s' },
        { id: 'item5', name: 'Chicken Tikka', price: 270, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJe7cTGkKFddQiBNbHwf6991ZakJxZ39PXSA&s' },
        { id: 'item6', name: 'Raita', price: 80, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2tp-iEusElmchFEeKQtoLogEHHt9vSAGaeg&s' },
      ],
    },
  ];

  return (
    <PaperProvider>
      <ScrollView>
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
          <View style={{ position: 'relative', backgroundColor: 'black' }}>
            <Image source={require('../Images/bolt.jpg')} style={{ width: '100%', height: 250 }} />
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ position: 'absolute', top: 10, left: 10, zIndex: 1 }}
            >
              <IconButton
                icon="arrow-left"
                size={25}
                iconColor={MD2Colors.white}
                style={{marginTop:24, right: 11 }}
              />
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 10, marginVertical: 10 }}>
            <Text style={{ fontSize: 17, flex: 1 }}>POPULAR CURATIONS</Text>
            <Divider style={{ height: 1, width: '54%' }} />
          </View>
          <FlatList
            data={Data}
            keyExtractor={(item) => item.id}
            renderItem={renderitem}
            horizontal={true}
            showsHorizontalScrollIndicator={true}
            contentContainerStyle={{ paddingVertical: 20 }}
          />
          <TouchableOpacity onPress={() => setModalVisible(true)} style={{ backgroundColor: 'white', borderWidth: 1, borderColor: MD2Colors.grey300, borderRadius: 20, margin: 10, width: 135, height: 35 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 15, margin: 10, bottom: 10 }}>Veg/Non-Veg</Text>
              <IconButton icon={'chevron-down'} size={25} iconColor='black' style={{ bottom: 10, right: 20 }} />
            </View>
          </TouchableOpacity>
          <Modal
            transparent={true}
            visible={modalVisible}
            animationType="slide"
            onRequestClose={() => setModalVisible(false)}
          >
            <View
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                backgroundColor: 'rgba(0,0,0,0.4)', // semi-transparent background
              }}
            >
              <View
                style={{
                  height: '40%',
                  backgroundColor: 'white',
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  padding: 20,
                }}
              >
                {/* Header */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Veg/Non-Veg</Text>
                  <IconButton icon="close" onPress={() => setModalVisible(false)} />
                </View>

                {/* Radio Buttons */}
                <RadioButton.Group onValueChange={newValue => setValue(newValue)} value={value}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20 }}>
                    <RadioButton value="veg" color='orange' />
                    <Text style={{ fontSize: 16 }}>Veg</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                    <RadioButton value="nonveg" color='orange' />
                    <Text style={{ fontSize: 16 }}>Non Veg</Text>
                  </View>
                </RadioButton.Group>

                {/* Buttons */}
                <View style={{ top: 60, gap: 20 }}>
                  <TouchableOpacity onPress={applyFilter} style={{ backgroundColor: 'orange', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10 }}>
                    <Text style={{ color: 'white', fontSize: 17, textAlign: 'center' }}>Apply</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={clearFilter} style={{ justifyContent: 'center' }}>
                    <Text style={{ color: 'grey', fontSize: 17, textAlign: 'center' }}>Clear Filters</Text>
                  </TouchableOpacity>

                </View>
              </View>
            </View>
          </Modal>
          <FlatList
            data={restaurants}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={{
                backgroundColor: 'white',
                borderRadius: 20,
                marginBottom: 30,
                marginHorizontal: 10,
                padding: 15,
                elevation: 5,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 3
              }}>
                {/* Restaurant Header */}
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 5
                }}>
                  <Text style={{ fontWeight: 'bold', fontSize: 20 }}>{item.name}</Text>
                  <TouchableOpacity onPress={() => navigation.navigate('Restaurantsitems')}>
                    <Text style={{ color: 'orange', fontSize: 14 }}>View Items &gt;</Text>
                  </TouchableOpacity>
                </View>

                {/* Restaurant Rating and Time */}
                <Text style={{ color: 'gray' }}>
                  {item.rating} ⭐ ({item.reviews} reviews) · {item.time}
                </Text>

                {/* Discount Text */}
                <Text style={{ color: 'orange', fontSize: 14, marginTop: 4 }}>{item.discount}</Text>

                {/* Horizontal Food Items List */}
                <FlatList
                  horizontal
                  data={item.items}
                  keyExtractor={subItem => subItem.id}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item: food }) => (
                    <View style={{
                      width: 220,
                      backgroundColor: '#f9f9f9',
                      marginVertical: 12,
                      marginRight: 12,
                      borderRadius: 10,
                      padding: 10,
                      elevation: 2
                    }}>
                      <Image
                        source={{ uri: food.image }}
                        style={{
                          width: '100%',
                          height: 120,
                          borderRadius: 8,
                          marginBottom: 8
                        }}
                      />
                      <Text style={{ fontSize: 15 }}>{food.name}</Text>
                      <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 6
                      }}>
                        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>₹{food.price}</Text>
                        <TouchableOpacity style={{
                          backgroundColor: 'green',
                          paddingVertical: 6,
                          paddingHorizontal: 16,
                          borderRadius: 6
                        }}>
                          <Text style={{ color: '#fff', fontWeight: 'bold' }}>ADD</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                />
              </View>
            )}
          />

        </View>
      </ScrollView>
    </PaperProvider>
  );
};