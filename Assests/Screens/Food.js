import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, TouchableWithoutFeedback, TextInput } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
export default function Food({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [value, setValue] = useState('veg');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState('all');
  const [playing, setPlaying] = useState(true);
  const [toggleOption, setToggleOption] = useState('discount');
  const [favorites, setFavorites] = useState({});
  const { width } = Dimensions.get('window');
  const [searchmodalVisible, setsearchModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Food');
  const [modalInput, setModalInput] = useState('');
  const [showBackToTopButton, setShowBackToTopButton] = useState(false);
  const flatListRef = useRef(null);
  const [selectedTab, setSelectedTab] = useState('Sort');
  const [selectedSort, setSelectedSort] = useState('Relevance (Default)');
  const [isFilterModalVisible, setFilterModalVisible] = useState(false);
  const [modalsortVisible, setModalsortVisible] = useState(false);
  const [selectedsortOption, setSelectedsortOption] = useState('Relevance (Default)');
  const [filteredRestaurants, setFilteredRestaurants] = useState(restaurantData);
  const [restaurant,setRestaurant]=useState(allRestaurants);
  const placeholderItems = ['Atta', 'Mango', 'Paneer', 'Pizza', 'Biryani', 'Icecream', 'Burger', 'Pasta', 'Somosa', 'Taccos', 'Rolls', 'Chocolate', 'Cake'];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex(prev => (prev + 1) % placeholderItems.length);
    }, 1000); // changes every 1 second

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    setShowBackToTop(scrollY > 300);
  };

  const scrollToTop = () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
  };

  const sampleFoodItems = [
    'Butter Chicken',
    'Butter Naan',
    'Paneer Butter Masala',
    'Burger',
    'Biryani',
  ];

  const tabs = [
    'Sort',
    'Food in 10 mins',
    'Offers',
    'Ratings',
    'Cost for two',
    'Veg/Non-Veg',
    'Cuisines',
  ];

  const sortOptions = [
    'Relevance (Default)',
    'Delivery Time',
    'Rating',
    'Cost: Low to High',
    'Cost: High to Low',
  ];

  const foodOptions = [
    'Food in 10 mins',
  ];

  const offerOptions = [
    'Offers',
  ];

  const ratingOptions = [
    'Ratings 4.5+',
    'Ratings 4.0+',
    'Ratings 3.5+',
  ];

  const costOptions = [
    'Rs.300-Rs.600',
    'Less than Rs.300',
    'Greater than Rs.600',
  ];

  const vegNonVegOptions = [
    'Pure Veg',
    'Non Veg',
  ];

  const cuisinesOptions = [
    'American', 'Andhra', 'Arbian', 'Asian', 'Bakery', 'Bengali', 'Beverages', 'Biryani',
    'Bubble Tea', 'Burgers', 'Cafe', 'Cakes', 'Cakes and Pastries', 'Chaat', 'Chinese',
    'Continental', 'Desserts', 'Fast Food', 'Grill', 'Haleem', 'Healthy Food', 'Home Food',
    'Hyberabadi', 'Ice Cream', 'Ice Cream Cakes', 'Indian', 'Italian', 'Italian-American',
    'Jain', 'Jucies', 'Kebabs', 'Korean', 'Lucknowi', 'Mexican', 'Momos', 'Mughlai',
    'Navratri Special', 'North Eastern', 'North Indian', 'Pastas', 'Pizzas', 'Persian',
    'Pizzas', 'Punjabi', 'Rolls', 'Rolls & Wraps', 'Salads', 'Snacks', 'South Indian',
    'Street Food', 'Sweets', 'Tandoor', 'Tandoori', 'Thai', 'Thalis', 'Tibetan', 'Waffle',
    'Sandwich', 'Shawarma', 'Wrap',
  ];
  const isAnyFilterSelected = () => {
    return (
      selectedSort !== sortOptions[0] ||
      selectedTab !== foodOptions[0] ||
      selectedTab !== offerOptions[0] ||
      selectedTab !== costOptions[0] ||
      selectedTab !== vegNonVegOptions[0] ||
      selectedTab !== cuisinesOptions[0]
    );
  };

  const showResults = modalInput.trim().length >= 3;
  const filteredFood = showResults
    ? sampleFoodItems.filter(item =>
      item.toLowerCase().includes(modalInput.toLowerCase())
    )
    : [];

  const showAlert = () => {
    Alert.alert(
      "Allow Microphone Access for Voice Search",
      "It'll help us translate your voice to search within Swiggy",
      [
        { text: "Deny", onPress: () => console.log("Microphone Access Denied"), style: "cancel" },
        { text: "Allow", onPress: () => console.log("Microphone Access Allowed") }
      ],
      { cancelable: true }
    );
  };

  const toggleValue = () => {
    if (value === 'veg') {
      setModalVisible(true);
    }
    setValue(prev => (prev === 'veg' ? 'non-veg' : 'veg'));
  };

  const handleOptionChange = (newValue) => {
    setSelectedOption(newValue);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  const onStateChange = useCallback((state) => {
    if (state === 'ended') {
      setPlaying(true);
      setTimeout(() => setPlaying(true), 100); // restart
    }
    if (state === 'paused') {
      setPlaying(true); // prevent pausing
    }
  }, []);
  const toggleFavorite = (id) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  const info = [
    { id: 1, title: 'FLAT 100 OFF', sub1: 'Use code:\nWELCOMEBACK100', sub2: 'ORDER NOW', img: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkdJ35LMvOkXn2Yj1-MrPesKjfkbdsl68wog&s' }, targetlink: 'Flatoffer' },
    { id: 2, title: 'BOLT', sub1: 'Food in 10mins', sub2: 'ORDER NOW', img: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7x2o41JJ72EDeEJOq2fApL2SZpHJT1flmTqANLbMftsQQbE9PO_Gnv4gO2Nqb3_OgY6Q&usqp=CAU' }, targetlink: 'Bolt' },
    { id: 3, title: 'OFFER FOR YOU', sub1: 'Get free delivery on every order', sub2: 'ORDER NOW', img: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc_N_pvOGyaOG8IGgsRfBIec7NSC6_mFU5VQ&s' }, targetlink: 'Freedelivery' },
    { id: 4, title: 'Fresh Meals On Train', sub1: 'Enjoy the widest variety\nof menu across 100+ stations', sub2: 'ENTER PTR', img: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTzl4WkJX67w0oUNAKV_OQ0C2NfDR85CZ6gv_Vyi3YmyQyLl5qfgfTTD1cNj5nYsJKsFs&usqp=CAU' }, targetlink: 'Foodtrain' },
  ];
  const cardColors = ['#d24e01', '#800000', '#FF4D00', '#B22222'];
  const discountItems = [
    { id: 1, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6_waGxF23cvFNZbvaL7PQhFrLnaLZZcDpgw&s', label: '50% OFF' },
    { id: 2, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTHtiYyQbo-yd5Sdope-zyNOr0UMT-8tY2lg&s', label: 'ITEMS ₹119' },
    { id: 3, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3HZWwIE_qdaCLENdGMVXUewyOdlsbbpV4ug&s', label: '₹100 OFF' },
    { id: 4, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPxfHHAolxpBw4112T7QoC_Q9zWzgvCTBWlg&s', label: 'ITEMS ₹49' },
    { id: 5, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpN0Ni9U07EBUfIx_udpH_7sV3wg08CL9NMw&s', label: '₹100 OFF' },
    { id: 6, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Aoz1P-cn8lxe7YzJ2D8lJj7Kp1xChWnuwpxT4GeccruNyK5VblH6jEsYNlwZCGhyR1M&usqp=CAU', label: '₹100 OFF' },
    { id: 7, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStIh-cqS6LsrlWeFRiWulZq4L3BqaIJg6BPA&s', label: '₹100 OFF' },
    { id: 8, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs9s_Z5xLTv4CiHeA2jjzEy_qwAP9acU2DNg&s', label: 'ITEMS ₹79' },
    { id: 9, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY-wvw3eYV3vzsIlbdzAYnYtxZrtHfyzHoeQ&s', label: 'ITEMS ₹249' },
    { id: 10, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR66cmTS37kf55CGj46VWhz66HRZuT0SCa6NQ&s', label: '50% OFF' },
    { id: 11, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0ml6B9_MFBdskktKxprLfPonqZh6r7_jyAg&s', label: '60% OFF' },
    { id: 12, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnn0DwvZhq17V7U4n-5W-dB-qEQq6oICeefw&s', label: '30% OFF' },
    { id: 13, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREZZFXdq9_hR8_pia0GDnE0siuZh_y4q9VWA&s', label: '65% OFF' },
    { id: 14, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmvh_4tyvQKz8QI5Y2GlERqNMMxvf2Us7HQw&s', label: '65% OFF' },
    { id: 15, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmUwlhFhDnemuUC0RPcDHHMS18_LCSdfmw3w&s', label: '165 OFF' },

  ];

  const fastItems = [
    { id: 16, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2v4OZ0K-XLGXNw9EpozZOLmsAFkWm2DaI6Q&s', label: '50% OFF' },
    { id: 17, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVAlFqpThaO_t4m_nOW3XNSyRHbkozO8DlXQ&s', label: 'ITEMS ₹119' },
    { id: 18, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9LNo42OhAy6YhuS3CCpjvqgOp7luwEf57iA&s', label: '₹100 OFF' },
    { id: 19, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVbwN7hmorGKnAjvWBnSWJ9AU18z3TRFa0Bg&s', label: 'ITEMS ₹49' },
    { id: 20, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCyCnCF8iE4ADys-znmrVH16JIcc7tGucgtw&s', label: '₹100 OFF' },
    { id: 21, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzLSWegZSAdvBYy9Tth0aYBsMMh9wGckvDFw&s', label: '₹100 OFF' },
    { id: 22, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSePIVP-OhCSPqjeC-1Xdnc-1q5OTqc518bZw&s', label: '₹100 OFF' },
    { id: 23, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToAp-wrSJ1Ds0xi3HblSp8U2gXMbjxZF6tBg&s', label: 'ITEMS ₹79' },
    { id: 24, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2Vsj1jgv24fudUAReZONVVkLK4hpUrfoIaA&s', label: 'ITEMS ₹249' },
    { id: 25, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMa4lcfUvZ4kQXYsfZAZXMRVzDV60Vt-ghNw&s', label: '50% OFF' },
    { id: 26, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0bsYNTGiG1iJduKC-rGVcWwf6QwPzL9zCsA&s', label: '60% OFF' },
    { id: 27, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfLknyR_O-iykUoR8k7_Idk_NyNyrI7nVzig&s', label: '30% OFF' },
    { id: 28, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Bu5gbYKlH2gS9x5wayNam-rc2iIS9CYdpU81WoYhQn_Vo1rJS3mBVydmB-HdcauVAHg&usqp=CAU', label: '65% OFF' },
    { id: 29, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTundmyTe9Y2fRW6z8Bw7ADooV07kixNvWA8w&s', label: '65% OFF' },
    { id: 30, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlNT4UQV4iILs6je4WDtDFBrhy-tvrqV_cZw&s', label: '165 OFF' },
  ];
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
  const Moredata = [
    { id: 1, matter: 'OFFER\nZONE', dia: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDv8jZV6LlAemOxYgiu8h3mk_epk2GBTWoTg&s', screen: 'Flatoffer' },
    { id: 2, matter: 'BOLT\nIN 10Mins', dia: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr4W8RZi6xbT8MiB0rFWbjLZ3F-2xcdAAG_kjo4PCaF3XpFXtiDIlR5BSrfo2ZHTnM7PQ&usqp=CAU', screen: 'Bolt' },
    { id: 3, matter: 'FREE\nDELIVERY', dia: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeVbZin7URmgs_QGk3DAxVDDz_iCk9ZBK9CQ&s', screen: 'Freedelivery' },
    { id: 4, matter: 'FOOD\nON TRAIN', dia: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlmTYCXekJMSyyGukCIca2uVBAUA4UPt_TvA&s', screen: 'Foodtrain' },

  ];
  const restaurantNames = [
    'Spice Garden', 'The Burger Hub', 'Pasta Point', 'Grill Nation', 'Urban Tadka',
    'Sushi House', 'Curry Kingdom', 'Tandoori Treats', 'Biryani Express', 'Pizza Planet',
    'Wrap & Roll', 'The Noodle Box', 'BBQ Barn', 'Fusion Feast', 'Taco Territory',
    'Dosa Delight', 'Chili & Chaat', 'Kebab Central', 'The Pancake Spot', 'Zesty Zing',
    'Foodie’s Heaven', 'Naan & Curry', 'Flame & Skewers', 'Wok Express', 'The Deli Stop',
    'Hearty Bites', 'Tiffin Tales', 'Cheesy Crust', 'Garam Masala', 'Bento Box',
    'Mom’s Kitchen', 'Crispy Corner', 'Magic Masala', 'The Vegan Joint', 'Taste of Punjab',
    'Noodle Nirvana', 'Royal Rasoi', 'Mediterraneo', 'Scoop & Swirl', 'The Grill Lab',
    'Momo Station', 'Gusto Italiano', 'The Chaap House', 'Quick Curry', 'Sub Delight',
    'Desi Tandoor', 'Chaat Street', 'The Spice Route', 'Rice & Bowl', 'The Local Zaika'
  ];
  const restaurantAddresses = [
    '12 MG Road, Bangalore', '221B Baker Street, London', '5th Avenue, NYC',
    'Sector 18, Noida', 'Marathahalli, Bangalore', 'Churchgate, Mumbai',
    'Connaught Place, Delhi', 'Jubilee Hills, Hyderabad', 'Anna Nagar, Chennai',
    'Park Street, Kolkata', 'Powai, Mumbai', 'BTM Layout, Bangalore',
    'Koramangala, Bangalore', 'Baner, Pune', 'Lajpat Nagar, Delhi',
    'Kalyani Nagar, Pune', 'Salt Lake, Kolkata', 'Whitefield, Bangalore',
    'Hitech City, Hyderabad', 'South Ex, Delhi', 'Bandra West, Mumbai',
    'Cyber City, Gurgaon', 'Viman Nagar, Pune', 'Indiranagar, Bangalore',
    'Saket, Delhi', 'Alwarpet, Chennai', 'Gachibowli, Hyderabad',
    'Shivaji Nagar, Pune', 'New Market, Kolkata', 'Karol Bagh, Delhi',
    'Jayanagar, Bangalore', 'Dadar, Mumbai', 'T Nagar, Chennai',
    'Civil Lines, Delhi', 'Kolkata Airport Area', 'Borivali, Mumbai',
    'Porur, Chennai', 'Manikonda, Hyderabad', 'Camp, Pune',
    'Behala, Kolkata', 'Noida Extension', 'Velachery, Chennai',
    'Parel, Mumbai', 'Malleswaram, Bangalore', 'Hauz Khas, Delhi',
    'Kharadi, Pune', 'Ameerpet, Hyderabad', 'Dum Dum, Kolkata',
    'Rohini, Delhi', 'Kundalahalli, Bangalore'
  ];
  const imagePool = [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp2xh06OSFiZX89BB8nAsnTXi9-tU61pCjXVKZrjWOBa9FlrIntZ_PvoHkYph_5cMVqjw&usqp=CAU',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxZz_3x-h3eCS-P2gQM8YsKfoM-haINGmtA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7P8Z9ChI6OpIuE8wCa-tKavv0rLLMrVejw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQndFDi_K-yNLK8alNhmg3Gh7aBLXeaitVFJw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFsgEqmphobqnTLIMr5WxVJ67gBaa2Izqj8A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQk865veD6pkGJu5BOrN6ApG3wV8YpHnXFLQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuacJGiTw_0MJIDtIl6G5IMOobh1Jngg--mQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlcKOX7akvE_4rKpwdoT-UOBEvFDTlmQgXRw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgMrp9vSGrbGJv3izKFD1vnJ4o6n_JY-QQeQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH8nnGE8VcY6uCgAsmqBUT1p1etXCUT4jRA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT01yOqS68nPF9nTrigMO7vonSm2TkDSoOJBQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRCBmZbFZSjapCpFBZUPhtlf9wUwB_BR12pA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyvQcuTNVMpJA9f2wuak81HRkEl7ALD6lEGg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHVZLpRW11h_kvpDxqTeOqi03eDJnuBS3kPQ&s',
  ];
  const getRandomImages = (count = 3) => {
    const shuffled = imagePool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const restaurantData = restaurantNames.map((name, i) => ({
    id: `${i + 1}`,
    name,
    address: restaurantAddresses[i],
    images: getRandomImages(),
    offer: i % 3 === 0 ? 'Items at Rs.119' : '',
    rating: Number((3 + Math.random() * 2).toFixed(1)), // ensures a number with 1 decimal
    cost: 100 + Math.floor(Math.random() * 600), // Rs.100 - Rs.700
    type: i % 2 === 0 ? 'veg' : 'nonveg',
    cuisines: ['Indian', 'Chinese', 'Italian'][i % 4], // rotate between 3 cuisines
  }));

  const allRestaurants = restaurantNames.map((name, i) => ({
  id: `${i + 1}`,
  name,
  address: restaurantAddresses[i],
  images: getRandomImages(),
  offer: i % 3 === 0 ? 'Items at Rs.119' : '',
  rating: +(3 + Math.random() * 2).toFixed(1),  // Random rating between 3.0 and 5.0
  cost: 100 + Math.floor(Math.random() * 600), // Rs.100 to Rs.700
  type: i % 2 === 0 ? 'veg' : 'nonveg',
  cuisines: ['Indian', 'Chinese', 'Italian', 'Mexican'][i % 4],
}));

  const applyFilters = () => {
    let filtered = [...restaurantData];

    // Sort Filter
    if (selectedSort === 'Rating') {
      filtered = filtered.sort((a, b) => b.rating - a.rating); // Only if rating exists
    } else if (selectedSort === 'Cost: Low to High') {
      filtered = filtered.sort((a, b) => a.cost - b.cost); // Only if cost exists
    } else if (selectedSort === 'Cost: High to Low') {
      filtered = filtered.sort((a, b) => b.cost - a.cost);
    }

    // Offer Filter
    if (selectedTab === 'Offers') {
      filtered = filtered.filter((res) => res.offer?.length > 0);
    }

    // Cost Filter
    if (selectedTab === 'Cost for two') {
      if (selectedSort === 'Rs.300-Rs.600') {
        filtered = filtered.filter((res) => res.cost >= 300 && res.cost <= 600);
      } else if (selectedSort === 'Less than Rs.300') {
        filtered = filtered.filter((res) => res.cost < 300);
      } else if (selectedSort === 'Greater than Rs.600') {
        filtered = filtered.filter((res) => res.cost > 600);
      }
    }

    // Cuisines Filter (assuming restaurantData has cuisine field)
    if (selectedTab === 'Cuisines') {
      filtered = filtered.filter((res) => res.cuisines?.includes(selectedSort));
    }

    // Veg/Non-Veg Filter (assuming restaurantData has `type`)
    if (selectedTab === 'Veg/Non-Veg') {
      if (selectedSort === 'Pure Veg') {
        filtered = filtered.filter((res) => res.type === 'veg');
      } else if (selectedSort === 'Non Veg') {
        filtered = filtered.filter((res) => res.type === 'nonveg');
      }
    }

    // Rating filter (hardcoded since your data doesn’t have rating, this is an example)
    if (selectedTab === 'Ratings') {
      if (selectedSort === 'Ratings 4.5+') {
        filtered = filtered.filter((res) => res.rating >= 4.5);
      } else if (selectedSort === 'Ratings 4.0+') {
        filtered = filtered.filter((res) => res.rating >= 4.0);
      } else if (selectedSort === 'Ratings 3.5+') {
        filtered = filtered.filter((res) => res.rating >= 3.5);
      }
    }

    // Save the filtered data
    setFilteredRestaurants(filtered);
  };

  const renderitem = ({ item }) => {
    return (
      <View style={{ alignItems: 'center', marginRight: 15, paddingBottom: 50, bottom: 10 }}>
        <Image source={{ uri: item.image }} style={{ borderRadius: 50, height: 50, width: 50 }} />
        <Text style={{ fontSize: 14, marginTop: 4, fontWeight: '600' }}>{item.tex}</Text>
      </View>
    );
  }
  const rendermoredata = ({ item }) => {
    return (
      <TouchableOpacity onPress={() => navigation.navigate(item.screen)} style={{ height: 100, width: 90, borderWidth: 1, borderColor: 'lightgrey', borderRadius: 20, backgroundColor: 'white' }}>
        <Text style={{ color: 'grey', textAlign: 'center', top: 4, fontSize: 15 }}>{item.matter}</Text>
        <Image source={{ uri: item.dia }} style={{ alignSelf: 'center', height: 60, width: 70 }} />
      </TouchableOpacity>
    );
  }
  const PromoCard = ({ title, sub1, sub2, img, bgColor, targetlink, navigation }) => {
    return (
      <View
        style={{
          width: width * 0.95,
          backgroundColor: bgColor,
          borderRadius: 20,
          padding: 15,
          elevation: 5,
          height: 160,
          justifyContent: 'center',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Left: Text */}
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 5 }}>
              {title}
            </Text>
            <Text style={{ fontSize: 14, color: 'white' }}>{sub1}</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(targetlink)}
              style={{
                backgroundColor: 'white',
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 12,
                marginTop: 10,
                alignSelf: 'flex-start',
              }}
            >
              <Text style={{ color: bgColor, fontWeight: 'bold' }}>{sub2}</Text>
            </TouchableOpacity>
          </View>

          {/* Right: Image */}
          <Image
            source={{ uri: img }}
            style={{
              width: 130,
              height: 100,
              borderRadius: 10,
              backgroundColor: 'white',
              right: 10
            }}
            resizeMode="cover"
          />
        </View>
      </View>
    );
  };
  const Card = ({ name, address, images = [], offer, rating, cost, type, cuisines }) => {
    const [isFav, setIsFav] = useState(false);

    return (
      <View style={{ margin: 10, borderRadius: 10, backgroundColor: '#fff', elevation: 5, overflow: 'hidden' }}>
        {/* Image Swiper */}
        <Swiper
          autoplay
          autoplayTimeout={3}
          loop
          showsPagination
          dotColor="#ccc"
          activeDotColor="#06402B"
          style={{ height: 180 }}
        >
          {Array.isArray(images) &&
            images.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={{ height: 180, width: width }}
                resizeMode="cover"
              />
            ))}
        </Swiper>

        {/* Top Right Icons */}
        <View style={{ position: 'absolute', right: 10, top: 10, flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => setIsFav(!isFav)}>
            <Icons
              name={isFav ? 'heart' : 'heart-outline'}
              size={24}
              color={isFav ? 'red' : 'white'}
              style={{ marginRight: 10 }}
            />
          </TouchableOpacity>
          <Icons name="dots-vertical" size={20} color="white" />
        </View>

        {/* Restaurant Info */}
        <View style={{ margin: 10 }}>
          {/* Name */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Icons name="silverware-fork-knife" size={20} color="black" />
            <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 10 }}>{name}</Text>
          </View>

          {/* Address */}
          <Text style={{ fontSize: 14, color: 'grey', marginBottom: 6 }}>{address}</Text>

          {/* Details Row */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10, marginBottom: 5 }}>
              <Icons name="star" size={16} color="#FFD700" />
              <Text style={{ fontSize: 14, marginLeft: 4 }}>
                {typeof rating === 'number' && !isNaN(rating) ? rating.toFixed(1) : 'N/A'}
              </Text>
            </View>
            <Text style={{ fontSize: 14 }}>₹{cost} for two</Text>
            <Text style={{ fontSize: 14 }}>{type === 'veg' ? '🌿 Veg' : '🍗 Non-Veg'}</Text>
            <Text style={{ fontSize: 14 }}>• {cuisines}</Text>
          </View>

          {/* Divider */}
          <View style={{ height: 1, backgroundColor: '#eee', marginVertical: 10 }} />

          {/* Offer Section */}
          {offer ? (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icons name="tag-outline" size={20} color="green" />
              <Text style={{ fontSize: 14, color: 'green', marginLeft: 5 }}>{offer}</Text>
            </View>
          ) : null}
        </View>
      </View>
    );
  };

  const renderCard = (item, navigation) => (
    <TouchableOpacity
      key={item.id}
      onPress={() => navigation.navigate('Restaurantsitems')}
      style={{
        width: 180,
        height: 120,
        marginRight: 12,
        borderRadius: 10,
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <Image
        source={{ uri: item.img }}
        style={{ width: '100%', height: '100%' }}
        resizeMode="cover"
      />
      {/* Bottom-left Text */}
      <Text
        style={{
          position: 'absolute',
          bottom: 8,
          left: 10,
          color: '#fff',
          fontWeight: 'bold',
          backgroundColor: 'rgba(0,0,0,0.5)',
          paddingHorizontal: 6,
          borderRadius: 4,
          fontSize: 13
        }}
      >
        {item.label}
      </Text>

      {/* Top-right Favorite Icon */}
      <TouchableOpacity
        onPress={() => toggleFavorite(item.id)}
        style={{
          position: 'absolute',
          top: 8,
          right: 8,
          backgroundColor: 'rgba(255,255,255,0.8)',
          padding: 4,
          borderRadius: 15
        }}
      >
        <Icons
          name={favorites[item.id] ? 'heart' : 'heart-outline'}
          size={18}
          color={favorites[item.id] ? '#FF3D00' : 'black'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
  return (
    <PaperProvider>
      <ScrollView>
        <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
          <View style={{ backgroundColor: '#06402B', paddingTop: 50, paddingHorizontal: 15, borderBottomLeftRadius: 15, borderBottomRightRadius: 15 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => navigation.navigate('Addressscreen')} style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Icons name="navigation-variant" size={24} color={MD2Colors.white} />
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.white, marginLeft: 5 }}>
                  Ram Nagar
                </Text>
                <IconButton icon="chevron-down" size={24} iconColor={MD2Colors.grey600} style={{ right: 10 }} />
              </TouchableOpacity>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity onPress={() => navigation.navigate('Buyone')} style={{ borderRadius: 22, overflow: 'hidden' }}>
                  <LinearGradient colors={[MD2Colors.orange500, MD2Colors.pink600]} style={{ borderRadius: 22 }}>
                    <Text style={{ color: 'white', fontWeight: 'bold', textAlign: 'center', paddingHorizontal: 10, paddingVertical: 8 }}>
                      Buyone
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
                <IconButton
                  icon="account"
                  size={24}
                  iconColor="white"
                  style={{ backgroundColor: MD2Colors.orange700, borderRadius: 24, marginLeft: 10 }}
                  onPress={() => navigation.navigate('Profilehome')}
                />
              </View>
            </View>
            <Text style={{ fontSize: 15, color: MD2Colors.white, bottom: 10 }}>Rednam Garden Near Pydah Deg...</Text>

            {/* Search + Toggle */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
              {/* Searchbar - 70% */}
              <View style={{ flex: 7, marginRight: 10 }}>
                <View>
                  <Searchbar
                    placeholder={`Search for '${placeholderItems[placeholderIndex]}'`}
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    onFocus={() => setsearchModalVisible(true)}
                    style={{
                      borderRadius: 15,
                      backgroundColor: MD2Colors.white,
                      borderColor: "grey",
                      borderWidth: 1,
                      paddingRight: 40
                    }}
                  />
                  <IconButton
                    icon="microphone"
                    size={20}
                    iconColor={MD2Colors.orange500}
                    style={{
                      position: 'absolute',
                      right: 5,
                      top: 5,
                      zIndex: 1
                    }}
                    onPress={showAlert}
                  />
                </View>
              </View>
              <Modal
                animationType="slide"
                transparent
                visible={searchmodalVisible}
                onRequestClose={() => setsearchModalVisible(false)}
              >
                {/* Overlay to dismiss on background tap */}
                <TouchableWithoutFeedback onPress={() => setsearchModalVisible(false)}>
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
                    <IconButton icon="arrow-left" size={24} onPress={() => setsearchModalVisible(false)} />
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
                  {/* Search Results */}
                  {showResults && (
                    <View style={{ marginTop: 16, flex: 1 }}>
                      activeTab === 'Food'
                      <FlatList
                        data={filteredFood}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => <Text style={{ paddingVertical: 8 }}>{item}</Text>}
                        ListEmptyComponent={<Text>No matching food found</Text>}
                      />
                    </View>
                  )}
                </View>
              </Modal>
              <View
                style={{
                  backgroundColor: 'white',
                  borderRadius: 15,
                  padding: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 55
                }}
              >
                <Text style={{ fontSize: 13, textAlign: 'center', marginBottom: 5 }}>
                  {value.toUpperCase()}
                </Text>
                <ToggleButton
                  icon={value === 'veg' ? 'toggle-switch-off-outline' : 'toggle-switch'}
                  value={value}
                  onPress={toggleValue}
                  size={32}
                  iconColor={value === 'veg' ? '#4CAF50' : '#F44336'}
                  style={{ backgroundColor: 'white', width: '100%', height: 30 }}
                />
              </View>
            </View>
            <View style={{ padding: 10 }}>
              <YoutubePlayer
                height={200}
                width={365}
                play={playing}
                videoId="BvfPfhsucpg"
                onChangeState={onStateChange}
                forceAndroidAutoplay={true}
                webViewProps={{
                  androidLayerType: 'hardware',
                }}
              />
            </View>
          </View>
          <Portal>
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={closeModal}
            >
              <View style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0,0,0,0.5)'
              }}>
                <View style={{
                  width: '80%',
                  backgroundColor: 'white',
                  padding: 20,
                  borderRadius: 10
                }}>
                  <IconButton
                    icon="close"
                    size={24}
                    iconColor={MD2Colors.grey700}
                    style={{ position: 'absolute', top: 10, right: 10, zIndex: 2 }}
                    onPress={closeModal}
                  />
                  <Text style={{ fontSize: 20, marginBottom: 20, fontWeight: '500' }}>
                    I want to see veg {'\n'}choices from
                  </Text>
                  <RadioButton.Group onValueChange={handleOptionChange} value={selectedOption}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, justifyContent: 'space-between' }}>
                      <Text>All Restaurants</Text>
                      <RadioButton value="all" color='#4CAF50' />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, justifyContent: 'space-between' }}>
                      <Text>Pure Veg Restaurants</Text>
                      <RadioButton value="veg" color='#4CAF50' />
                    </View>
                  </RadioButton.Group>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TouchableOpacity style={{ backgroundColor: '#4CAF50', padding: 15, borderRadius: 15, margin: 10, width: '90%' }} onPress={() => navigation.navigate('tabfood')}>
                      <Text style={{ fontSize: 16, color: MD2Colors.white, textAlign: 'center' }}>Show Restaurants</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          </Portal>
          <View style={{ height: 200, marginTop: 20 }}>
            <Swiper
              showsPagination
              autoplay
              autoplayTimeout={4}
              dotColor="#ccc"
              activeDotColor="#06402B"
              loop
            >
              {info.map((item, index) => (
                <View key={item.id} style={{ alignItems: 'center', justifyContent: 'center' }}>
                  <PromoCard
                    title={item.title}
                    sub1={item.sub1}
                    sub2={item.sub2}
                    img={item.img.uri}
                    bgColor={cardColors[index % cardColors.length]}
                    targetlink={item.targetlink}
                    navigation={navigation}
                  />
                </View>
              ))}
            </Swiper>
          </View>
          <View style={{ flex: 1, padding: 20, backgroundColor: '#fff', marginBottom: 20, bottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <TouchableOpacity
                onPress={() => setToggleOption('discount')}
                style={{
                  backgroundColor: toggleOption === 'discount' ? '#FF5722' : '#E0E0E0',
                  paddingVertical: 12,
                  paddingHorizontal: 45,
                  borderTopLeftRadius: 20,
                  borderBottomLeftRadius: 20,
                }}
              >
                <Text style={{ color: toggleOption === 'discount' ? 'white' : 'black', fontWeight: 'bold' }}>
                  Min ₹100 OFF
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setToggleOption('fast')}
                style={{
                  backgroundColor: toggleOption === 'fast' ? '#FF5722' : '#E0E0E0',
                  paddingVertical: 12,
                  paddingHorizontal: 45,
                  borderTopRightRadius: 20,
                  borderBottomRightRadius: 20,
                }}
              >
                <Text style={{ color: toggleOption === 'fast' ? 'white' : 'black', fontWeight: 'bold' }}>
                  10 Mins Delivery
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={true} contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 10 }} style={{ marginTop: 20 }}>
              {(toggleOption === 'discount' ? discountItems : fastItems).map(item => renderCard(item, navigation))}
            </ScrollView>
          </View>
          <View style={{ bottom: 40 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', margin: 15 }}>What's on your mind?</Text>
            <FlatList
              data={Data}
              keyExtractor={(item) => item.id}
              renderItem={renderitem}
              horizontal={true}
              showsHorizontalScrollIndicator={true}
              contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 10 }}
            />
          </View>
          <View style={{ bottom: 100 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', margin: 15 }}>More on Swiggy</Text>
            <FlatList
              data={Moredata}
              keyExtractor={(item) => `more-${item.id}`}
              renderItem={rendermoredata}
              horizontal={true}
              showsHorizontalScrollIndicator={true}
              contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 10, gap: 15 }}
            />
          </View>
          <SafeAreaView style={{ flex: 1 }}>
            <View style={{ bottom: 50, position: 'absolute', left: 0, right: 0, paddingHorizontal: 10 }}>
              <ScrollView horizontal={true} showsHorizontalScrollIndicator={true} contentContainerStyle={{ paddingVertical: 10 }}>
                <View style={{ flexDirection: 'row' }}>
                  {[
                    { label: 'Filter', icon: 'filter-variant', onPress: () => setFilterModalVisible(true) },
                    { label: 'Sort by', icon: 'chevron-down', onPress: () => setModalsortVisible(true) },
                    { label: 'BOLT Food in 10 mins' },
                    { label: 'Offers' },
                    { label: 'Ratings 4.0+' },
                    { label: 'Rs.300-Rs.600' },
                    { label: 'Less than Rs.300' },
                    { label: 'Pure Veg' },
                    { label: 'Cuisines', icon: 'chevron-down' },
                  ].map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={item.onPress}
                      style={{
                        backgroundColor: 'white',
                        borderWidth: 1,
                        borderColor: 'grey',
                        borderRadius: 20,
                        paddingHorizontal: 10,
                        height: 35,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'row',
                        marginRight: 10,
                      }}
                    >
                      <Text style={{ fontSize: 14 }}>{item.label}</Text>
                      {item.icon && (
                        <Icons name={item.icon} size={20} color="black" style={{ marginLeft: 5 }} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
            <Modal
              visible={isFilterModalVisible}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setFilterModalVisible(false)}
            >
              <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}>
                <View style={{ height: '80%', backgroundColor: '#fff', borderTopRightRadius: 20, borderTopLeftRadius: 20, overflow: 'hidden' }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: 20 }}>
                    <Text style={{ fontSize: 20, top: 10 }}>Filter</Text>
                    <TouchableOpacity onPress={() => setFilterModalVisible(false)} style={{ position: 'absolute', top: 10, right: 10, zIndex: 10 }}>
                      <Icons name="close" size={24} color="black" />
                    </TouchableOpacity>
                  </View>
                  <Divider style={{ height: 1 }} />
                  {/* Vertical Tabs Filter Code */}
                  <View style={{ flexDirection: 'row', flex: 1 }}>
                    <View style={{ width: 120, backgroundColor: '#f6f6f6' }}>
                      {tabs.map((tab, index) => (
                        <TouchableOpacity
                          key={index}
                          onPress={() => setSelectedTab(tab)}
                          style={{
                            padding: 15,
                            backgroundColor: selectedTab === tab ? '#fff' : '#f6f6f6',
                            borderLeftWidth: 4,
                            borderLeftColor: selectedTab === tab ? 'orange' : 'transparent',
                          }}
                        >
                          <Text style={{ color: selectedTab === tab ? 'orange' : '#333' }}>{tab}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                    <View style={{ flex: 1, padding: 20 }}>
                      {selectedTab === 'Sort' && (
                        <View>
                          <Text style={{ fontSize: 18, marginBottom: 10 }}>SORT BY</Text>
                          {sortOptions.map((option, index) => (
                            <TouchableOpacity key={index} onPress={() => setSelectedSort(option)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                              <RadioButton
                                value={option}
                                status={selectedSort === option ? 'checked' : 'unchecked'}
                                onPress={() => setSelectedSort(option)}
                                color='orange'
                              />
                              <Text style={{ marginLeft: 8 }}>{option}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      {selectedTab === 'Food in 10 mins' && (
                        <View>
                          <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                          {foodOptions.map((option, index) => (
                            <TouchableOpacity
                              key={index}
                              onPress={() => setSelectedSort(option)}
                              style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                            >
                              <Checkbox
                                status={selectedSort === option ? 'checked' : 'unchecked'}
                                onPress={() => setSelectedSort(option)}
                                color="orange"
                              />
                              <Text style={{ marginLeft: 8 }}>{option}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      {selectedTab === 'Offers' && (
                        <View>
                          <Text style={{ fontSize: 18 }}>RESTAURANTSWITH</Text>
                          {offerOptions.map((option, index) => (
                            <TouchableOpacity
                              key={index}
                              onPress={() => setSelectedSort(option)}
                              style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                            >
                              <Checkbox
                                status={selectedSort === option ? 'checked' : 'unchecked'}
                                onPress={() => setSelectedSort(option)}
                                color="orange"
                              />
                              <Text style={{ marginLeft: 8 }}>{option}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      {selectedTab === 'Ratings' && (
                        <View>
                          <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                          {ratingOptions.map((option, index) => (
                            <TouchableOpacity
                              key={index}
                              onPress={() => setSelectedSort(option)}
                              style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                            >
                              <Checkbox
                                status={selectedSort === option ? 'checked' : 'unchecked'}
                                onPress={() => setSelectedSort(option)}
                                color="orange"
                              />
                              <Text style={{ marginLeft: 8 }}>{option}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      {selectedTab === 'Cost for two' && (
                        <View>
                          <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                          {costOptions.map((option, index) => (
                            <TouchableOpacity
                              key={index}
                              onPress={() => setSelectedSort(option)}
                              style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                            >
                              <Checkbox
                                status={selectedSort === option ? 'checked' : 'unchecked'}
                                onPress={() => setSelectedSort(option)}
                                color="orange"
                              />
                              <Text style={{ marginLeft: 8 }}>{option}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      {selectedTab === 'Veg/Non-Veg' && (
                        <View>
                          <Text style={{ fontSize: 18 }}>FILTERBY</Text>
                          {vegNonVegOptions.map((option, index) => (
                            <TouchableOpacity
                              key={index}
                              onPress={() => setSelectedSort(option)}
                              style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                            >
                              <Checkbox
                                status={selectedSort === option ? 'checked' : 'unchecked'}
                                onPress={() => setSelectedSort(option)}
                                color="orange"
                              />
                              <Text style={{ marginLeft: 8 }}>{option}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      )}

                      {selectedTab === 'Cuisines' && (
                        <View>
                          <Text style={{ fontSize: 18 }}>FILTERBY CUISINES</Text>
                          <ScrollView>
                            {cuisinesOptions.map((option, index) => (
                              <TouchableOpacity
                                key={index}
                                onPress={() => setSelectedSort(option)}
                                style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}
                              >
                                <Checkbox
                                  status={selectedSort === option ? 'checked' : 'unchecked'}
                                  onPress={() => setSelectedSort(option)}
                                  color="orange"
                                />
                                <Text style={{ marginLeft: 8 }}>{option}</Text>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        </View>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      padding: 15,
                      borderTopWidth: 1,
                      borderColor: '#eee',
                      backgroundColor: '#fff',
                    }}
                  >
                    {/* Clear Filters Button */}
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedTab(tabs[0]);
                        setSelectedSort(sortOptions[0]);
                        setSelectedSort(foodOptions[0]);
                        setSelectedSort(offerOptions[0]);
                        setSelectedSort(costOptions[0]);
                        setSelectedSort(vegNonVegOptions[0]);
                      }}
                      style={{
                        flex: 1,
                        marginRight: 10,
                        paddingVertical: 12,
                        alignItems: 'center',
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: 'orange',
                      }}
                    >
                      <Text style={{ color: 'orange', fontWeight: 'bold' }}>Clear Filters</Text>
                    </TouchableOpacity>

                    {/* Apply Button */}
                    <TouchableOpacity
                      disabled={!isAnyFilterSelected()}
                      onPress={() => {
                        applyFilters();
                        setFilterModalVisible(false);
                      }}
                      style={{
                        flex: 1,
                        marginLeft: 10,
                        paddingVertical: 12,
                        alignItems: 'center',
                        borderRadius: 10,
                        backgroundColor: isAnyFilterSelected() ? 'orange' : '#ccc',
                      }}
                    >
                      <Text
                        style={{
                          color: isAnyFilterSelected() ? 'white' : 'grey',
                          fontWeight: 'bold',
                        }}
                      >
                        Apply
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          </SafeAreaView>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalsortVisible}
            onRequestClose={() => setModalsortVisible(false)}
          >
            <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)', padding: 20 }}>
              <View style={{ backgroundColor: 'white', borderRadius: 10, padding: 20 }}>
                {sortOptions.map((option) => (
                  <View key={option} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <RadioButton
                      value={option}
                      status={selectedsortOption === option ? 'checked' : 'unchecked'}
                      onPress={() => setSelectedsortOption(option)}
                      color='orange'
                    />
                    <Text onPress={() => setSelectedsortOption(option)}>{option}</Text>
                  </View>
                ))}

                <TouchableOpacity onPress={() => setModalsortVisible(false)} style={{ marginTop: 20, backgroundColor: 'black', paddingVertical: 10, borderRadius: 5, alignItems: 'center' }}>
                  <Text style={{ color: 'white' }}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          <View style={{ flex: 1, bottom: 50 }}>
            <FlatList
              ref={flatListRef}
              data={filteredRestaurants}
              keyExtractor={(item) => `restaurant-${item.id}`}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => navigation.navigate('Restaurantsitems')}>
                  <Card
                    name={item.name}
                    address={item.address}
                    images={item.images}
                    offer={item.offer}
                    rating={item.rating}
                    cost={item.cost}
                    cuisines={item.cuisines}
                  />
                </TouchableOpacity>
              )}
              contentContainerStyle={{ paddingBottom: 200 }}
              onScroll={handleScroll}
              scrollEventThrottle={16}
            />
            {showBackToTopButton && (
              <TouchableOpacity
                onPress={scrollToTop}
                style={{
                  position: 'absolute',
                  bottom: 20,
                  left: '50%',
                  backgroundColor: 'black',
                  padding: 12,
                  borderRadius: 25,
                  alignItems: 'center',
                  zIndex: 1000,
                }}
              >
                <Text style={{ color: 'white', fontWeight: 'bold' }}>BACK TO TOP</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </PaperProvider>
  );
};
