import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Modal, ScrollView, Dimensions, Image, FlatList, SafeAreaView, ImageBackground } from 'react-native';
import { IconButton, MD2Colors, Searchbar, ToggleButton, Portal, RadioButton, Provider as PaperProvider, Card, Divider, Checkbox } from 'react-native-paper';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import YoutubePlayer from 'react-native-youtube-iframe';
import Swiper from 'react-native-swiper';
const { width } = Dimensions.get('window');
const initialRestaurants = [
    {
        name: 'Midway - Elegant...',
        rating: '4.3',
        distance: '0.9 km',
        cuisine: 'South Indian',
        discount: 'FLAT 15% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnVod72HLZH2YDpP80BmYvmSAGGqDo2V9lQ&s',
        favorite: false,
    },
    {
        name: 'Coastal Curry',
        rating: '4.5',
        distance: '1.2 km',
        cuisine: 'Seafood',
        discount: '20% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOnou9IhrPluQmG9ZGxabgV-SiiIPMJUJcEg&s',
        favorite: false,
    },
    {
        name: 'Urban Tandoor',
        rating: '4.1',
        distance: '2.0 km',
        cuisine: 'North Indian',
        discount: 'FLAT 10% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJh_1E4-C3Tefai6wRaKIXFzYgGm5rwp7P1ubVnf5WReQxjjr8yPmRnwXHALgooef0jjE&usqp=CAU',
        favorite: false,
    },
    {
        name: 'Spice Route',
        rating: '4.6',
        distance: '0.5 km',
        cuisine: 'Chinese',
        discount: 'Buy 1 Get 1',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDq72cDyFmQneeVkz7sbIMQBWvqXzSMoBQfQ&s',
        favorite: false,
    },
    {
        name: 'Sushi Central',
        rating: '4.8',
        distance: '3.1 km',
        cuisine: 'Japanese',
        discount: 'FLAT 25% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvrPfPWQeYAOC8CQpNYozBYyRxvMoD6f5TbA&s',
        favorite: false,
    },
    {
        name: 'Green Earth',
        rating: '4.2',
        distance: '2.5 km',
        cuisine: 'Vegan',
        discount: 'SAVE 15%',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdCwD4dgH2Hw9bcRCiDsXNe3l-llCk74yyVw&s',
        favorite: false,
    },
    {
        name: 'La Pino’s Pizza',
        rating: '4.0',
        distance: '0.7 km',
        cuisine: 'Italian',
        discount: 'Buy 2 Get 1',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE42DYTltVwwTu49iZusokIKG1XTmTHcd9Wg&s',
        favorite: false,
    },
    {
        name: 'The Grill House',
        rating: '4.4',
        distance: '1.9 km',
        cuisine: 'BBQ',
        discount: 'FLAT ₹100 OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnxtOcZnIj3CY6eeRuE544YjhlecnWO7aXpw&s',
        favorite: false,
    },
    {
        name: 'Bombay Chaat',
        rating: '4.1',
        distance: '0.6 km',
        cuisine: 'Street Food',
        discount: '15% Cashback',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOxBXh3VTtvBMkYQoKr5db2k7HB3uq5Y3X7w&s',
        favorite: false,
    },
    {
        name: 'Punjab Express',
        rating: '4.3',
        distance: '2.3 km',
        cuisine: 'Punjabi',
        discount: 'FLAT ₹50 OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPo12l9_Jy9NdUosKXClK6v4AF2E1K9TD4CQ&s',
        favorite: false,
    },
    {
        name: 'Momomia',
        rating: '4.0',
        distance: '1.0 km',
        cuisine: 'Tibetan',
        discount: '20% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-EPg0YVP6J6taZZ7Yo1WolmS1UJOrrrjasQ&s',
        favorite: false,
    },
    {
        name: 'Kafe Noir',
        rating: '4.7',
        distance: '1.8 km',
        cuisine: 'Cafe',
        discount: 'Free Dessert',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2KHJxO35e5ygANajbd_y1ltTtasQUyhJTpiGOlMiF7l5xAc1Kts_7_6QpyeRUTZZmC5o&usqp=CAU',
        favorite: false,
    },
];
const spotlightData = [
    {
        id: '1',
        title: 'Cosmic House',
        desc: 'Clubbing, drinks & cheers',
        offer: 'Flat 15% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxPBUprWIP_Pin-2IVWbKUC6XnLtx5N9cj4A&s',
    },
    {
        id: '2',
        title: 'Katana Lounge',
        desc: 'City vibes & coffee',
        offer: 'Flat 10% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPDHHI6GxfgjJyVHJ0bFPmMtT2Mtl9sOWHFw&s',
    },
    {
        id: '3',
        title: 'Sky Lounge',
        desc: 'Premium cocktails & music',
        offer: 'Flat 20% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWNK9ZOyM_xBmRz6-lgYww4YrMv0k9l1Vdyg&s',
    },
    {
        id: '4',
        title: 'Vibe Tavern',
        desc: 'DJs, drinks & dance floor',
        offer: 'Flat 25% OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPjygb_vQbpM_rHP9l-xR9WnnHhMR7fVsRaQ&s',
    },
    {
        id: '5',
        title: 'Midnight Brew',
        desc: 'Craft beers & chill tunes',
        offer: 'Buy 1 Get 1 Free',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT12ejpjwKwJwi31UsybznvfeP7UqNp0mURqA&s',
    },
    {
        id: '6',
        title: 'Neon Social',
        desc: 'Live bands & gourmet bites',
        offer: 'Flat ₹200 OFF',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMoxemsmu1-lioBManAP0IIEVY8cFFBCA3fg&s',
    },
];
const topCards = [
    {
        title: 'Restaurants\nnear me',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUHnnU8ilDwD8qxikpojg3D1QwTOWd2RdUkw&s',
    },
    {
        title: 'Pre-Book\nOffers',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA3_T5y4qRJoFGwYZyqxt0R4UOmq-0zlaKwg&s',
    },
];

const bottomCards = [
    {
        title: 'Pubs & Bars',
        image: require('../Images/pub.jpg'),
    },
    {
        title: 'Budget friendly',
        image: require('../Images/budget.jpg'),
    },
    {
        title: 'Cafes',
        image: require('../Images/cafe.jpg'),
    },
    {
        title: 'Luxury dining',
        image: require('../Images/luxury.jpg'),
    },
];

const sampleRestaurants = [
    {
        id: 1,
        name: 'The Coastal Bay',
        location: 'RK Beach, 2.1 km',
        cuisines: 'Seafood, Continental',
        price: '₹2000 for two',
        rating: '4.6',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO4JEtEtIJjLyt4QbLEmpU6yAoGCkZkR_vtQ&s',
        offers: ['Flat 10% off on pre-booking', '+2 offers'],
    },
    {
        id: 2,
        name: 'Spice Garden',
        location: 'Gajuwaka, 5.0 km',
        cuisines: 'South Indian, Chinese',
        price: '₹900 for two',
        rating: '4.3',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqCqQc5mtEB8C4F0xpj86bK50PvgPRkKcSmA&s',
        offers: ['20% off via Dineout', '+1 offer'],
    },
    {
        id: 3,
        name: 'Royal Biryani House',
        location: 'Dwaraka Nagar, 3.2 km',
        cuisines: 'Hyderabadi, Mughlai',
        price: '₹1100 for two',
        rating: '4.7',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgKKNFStuxTzFmpq7wyf5tLpl_BFOiDRA55A&s',
        offers: ['Buy 1 Get 1 Free', '+4 offers'],
    },
    {
        id: 4,
        name: 'Cafe La Vibe',
        location: 'Siripuram, 1.5 km',
        cuisines: 'Cafe, Desserts',
        price: '₹750 for two',
        rating: '4.2',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToIKCJjOf12zAUGcpW6N-iRrrq2E614g2_Nw&s',
        offers: ['Free dessert with main course', '+1 offer'],
    },
    {
        id: 5,
        name: 'BBQ Flamez',
        location: 'Waltair Uplands, 2.7 km',
        cuisines: 'BBQ, North Indian',
        price: '₹1600 for two',
        rating: '4.4',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqBIfuyZJn8XoLxThlaJcWpQkYa9UwU0pW0w&s',
        offers: ['Flat ₹200 OFF', '+2 offers'],
    },
    {
        id: 6,
        name: 'The Vegan Spot',
        location: 'MVP Colony, 4.0 km',
        cuisines: 'Vegan, Organic',
        price: '₹1300 for two',
        rating: '4.8',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi9pLGGzPYZ9rRGd9ICACBrjTJhElhANyIAw&s',
        offers: ['10% off on Green Meals', '+1 offer'],
    },
    {
        id: 7,
        name: 'Midnight Kitchen',
        location: 'Dabagardens, 6.5 km',
        cuisines: 'Fast Food, Beverages',
        price: '₹600 for two',
        rating: '4.0',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS4b1r40BV8l8b6kwKJ1mIhUBkaaDRXJ6lzQ&s',
        offers: ['Late night combo ₹399', '+1 offer'],
    },
    {
        id: 8,
        name: 'Tandoori Junction',
        location: 'Jagadamba Junction, 3.9 km',
        cuisines: 'Tandoori, Indian',
        price: '₹1250 for two',
        rating: '4.5',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRihPeFq_TtTzYm_Gg-zvxmdoWYQHr_i5nFhqKQzJap8qOwbDPmUAZTb4GiWA0vPfQUMEo&usqp=CAU',
        offers: ['Free drink on orders above ₹800', '+3 offers'],
    },
    {
        id: 9,
        name: 'Sushi & More',
        location: 'VIP Road, 2.3 km',
        cuisines: 'Japanese, Asian',
        price: '₹1900 for two',
        rating: '4.6',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCqmrT_ieq22rCKwemMqvhnP5o4aUBMnKCpg&s',
        offers: ['15% off for members', '+2 offers'],
    },
    {
        id: 10,
        name: 'Italian Crust',
        location: 'Lawsons Bay, 3.0 km',
        cuisines: 'Italian, Pizza',
        price: '₹1400 for two',
        rating: '4.4',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU2XU6Lw_w_9CcvTJh8NogqhRBIXIwQWvRtg&s',
        offers: ['Buy 2 pizzas get 1 free', '+3 offers'],
    },
];
const featuredData = [
    {
        name: 'Rockdale',
        location: 'Waltair Main Road',
        cuisine: 'South Indian',
        feature: 'Table booking',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRlW9a2c-Bh4Tmwa1_gX1FY7Qx1GGdrQhO5MrBeaMPCK-2KVQIKZaFIbH_2S06PExBCGQ&usqp=CAU',
    },
    {
        name: 'Feast N Fit',
        location: 'MVP Colony',
        cuisine: 'North Indian, South Indian',
        feature: '₹1500 for two',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeIoDW1fDATNtBa3nTbnXhIF8tNZEelUlQEA&s',
    },
    {
        name: 'Bay Leaf Bistro',
        location: 'RK Beach',
        cuisine: 'Continental, Italian',
        feature: 'Live Music',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhSdEIvJJuPnZkZPYIAl3l8qx-YdmJttYWVg&s',
    },
    {
        name: 'Spice Route',
        location: 'Dwaraka Nagar',
        cuisine: 'Hyderabadi, Biryani',
        feature: 'Flat 20% Off',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw-80VvDJN2OF6oUnE7aDUtS2DwJtzKp6faQ&s',
    },
    {
        name: 'The Curry House',
        location: 'Seethammadhara',
        cuisine: 'North Indian',
        feature: 'Buffet Available',
        image: 'https://d4t7t8y8xqo0t.cloudfront.net/resized/750X436/eazytrendz%2F4204%2Ftrend20231122055103.jpg',
    },
    {
        name: 'Grill & Smoke',
        location: 'Lawsons Bay',
        cuisine: 'BBQ, American',
        feature: 'Outdoor Seating',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShl7k3hmUkDZuTP3C_Y3eCD4NCPz1uSEBw2Q&s',
    },
    {
        name: 'Tandoori Tales',
        location: 'Jagadamba Junction',
        cuisine: 'Tandoori, Indian',
        feature: '₹1200 for two',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE7tKO52eYgKvqgsO6Y-B29GH95-TCwhsamA&s',
    },
    {
        name: 'Urban Café',
        location: 'Siripuram',
        cuisine: 'Cafe, Fast Food',
        feature: 'Free Wi-Fi',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOPVHgr5Ho_0wc2O6ElOl5AZQtp5vQzBib1A&s',
    },
    {
        name: 'Ocean Bites',
        location: 'Beach Road',
        cuisine: 'Seafood',
        feature: 'Sea View',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzNFvNeny6IE3DhQP4TQss3tUOHAaJF3O49A&s',
    },
    {
        name: 'Veggie Delight',
        location: 'MVP Double Road',
        cuisine: 'Vegetarian, Vegan',
        feature: 'Organic Menu',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVABgeduCvenJ-o14G4bPaLOh6xQRIZV3X-g&s',
    },
];

const locations = [
    {
        name: 'Dwaraka\nNagar',
        bgColor: '#F3D7FF',
        overlayLetter: 'D',
        overlayColor: '#D49DFF',
        textColor: '#351C4D',
    },
    {
        name: 'Gajuwaka',
        bgColor: '#D2F4E5',
        overlayLetter: 'G',
        overlayColor: '#7EE4B9',
        textColor: '#0C3C2D',
    },
    {
        name: 'Panduranga\nPuram',
        bgColor: '#FFD5D5',
        overlayLetter: 'P',
        overlayColor: '#FF9F9F',
        textColor: '#5C1414',
    },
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
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVABgeduCvenJ-o14G4bPaLOh6xQRIZV3X-g&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp2xh06OSFiZX89BB8nAsnTXi9-tU61pCjXVKZrjWOBa9FlrIntZ_PvoHkYph_5cMVqjw&usqp=CAU',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxZz_3x-h3eCS-P2gQM8YsKfoM-haINGmtA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzNFvNeny6IE3DhQP4TQss3tUOHAaJF3O49A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7P8Z9ChI6OpIuE8wCa-tKavv0rLLMrVejw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQndFDi_K-yNLK8alNhmg3Gh7aBLXeaitVFJw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOPVHgr5Ho_0wc2O6ElOl5AZQtp5vQzBib1A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFsgEqmphobqnTLIMr5WxVJ67gBaa2Izqj8A&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQk865veD6pkGJu5BOrN6ApG3wV8YpHnXFLQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShl7k3hmUkDZuTP3C_Y3eCD4NCPz1uSEBw2Q&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuacJGiTw_0MJIDtIl6G5IMOobh1Jngg--mQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlcKOX7akvE_4rKpwdoT-UOBEvFDTlmQgXRw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhSdEIvJJuPnZkZPYIAl3l8qx-YdmJttYWVg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgMrp9vSGrbGJv3izKFD1vnJ4o6n_JY-QQeQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH8nnGE8VcY6uCgAsmqBUT1p1etXCUT4jRA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMoxemsmu1-lioBManAP0IIEVY8cFFBCA3fg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT01yOqS68nPF9nTrigMO7vonSm2TkDSoOJBQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRCBmZbFZSjapCpFBZUPhtlf9wUwB_BR12pA&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPDHHI6GxfgjJyVHJ0bFPmMtT2Mtl9sOWHFw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyvQcuTNVMpJA9f2wuak81HRkEl7ALD6lEGg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHVZLpRW11h_kvpDxqTeOqi03eDJnuBS3kPQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnVod72HLZH2YDpP80BmYvmSAGGqDo2V9lQ&s',
];
const darkColors = ['#3C0008', '#222222', '#8f4b41', '#121c04', '#303234', '#8D4004']; // Add more if needed
export default function Dineout({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [restaurants, setRestaurants] = useState(initialRestaurants);
    const [hotels, setHotels] = useState(sampleRestaurants);
    const [selectedTab, setSelectedTab] = useState('Sort');
    const [selectedSort, setSelectedSort] = useState('Relevance (Default)');
    const [isFilterModalVisible, setFilterModalVisible] = useState(false);
    const [modalsortVisible, setModalsortVisible] = useState(false);
    const [selectedsortOption, setSelectedsortOption] = useState('Relevance (Default)');
    const flatListRef = useRef(null);

    const toggleFavorite = (index) => {
        const updated = [...restaurants];
        updated[index].favorite = !updated[index].favorite;
        setRestaurants(updated);
    };
    const Favorite = (index) => {
        const updated = [...hotels];
        updated[index].favorite = !updated[index].favorite;
        setHotels(updated);
    };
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
    const getRandomImages = (count = 3) => {
        const shuffled = imagePool.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    const restaurantData = restaurantNames.map((name, i) => ({
        id: `${i + 1}`,
        name,
        address: restaurantAddresses[i],
        images: getRandomImages(),
        offer: 'Items at Rs.119',
    }));
    const handleScroll = (event) => {
        const scrollY = event.nativeEvent.contentOffset.y;
        setShowBackToTop(scrollY > 300);
    };
    const Card = ({ name, address, images = [], offer }) => {
        const [isFav, setIsFav] = useState(false);

        return (
            <TouchableOpacity onPress={()=> navigation.navigate('Dineoutpaybill')}>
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
                    {Array.isArray(images) && images.map((img, index) => (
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

                {/* Restaurant Name */}
                <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                    <Icons name="silverware-fork-knife" size={20} color="black" />
                    <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 10 }}>{name}</Text>
                </View>

                {/* Address */}
                <Text style={{ fontSize: 14, color: 'grey', marginLeft: 10, marginBottom: 5 }}>{address}</Text>

                {/* Divider */}
                <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 10, marginVertical: 5 }} />

                {/* Offer Section */}
                <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                    <Icons name="tag-outline" size={20} color="green" />
                    <Text style={{ fontSize: 14, color: 'green', marginLeft: 5 }}>{offer}</Text>
                </View>
            </View>
            </TouchableOpacity>
        );
    }

    const renderitem = ({ item }) => {
        return (
            <TouchableOpacity style={{ alignItems: 'center', marginRight: 15, paddingBottom: 50, bottom: 10 }} onPress={()=> navigation.navigate('Dineoutrestaurant')}>
                <Image source={{ uri: item.image }} style={{ borderRadius: 50, height: 50, width: 50 }} />
                <Text style={{ fontSize: 14, marginTop: 4, fontWeight: '600' }}>{item.tex}</Text>
            </TouchableOpacity>
        );
    }
    const renderCard = ({ item, index }) => {
        const backgroundColor = darkColors[index % darkColors.length];

        return (
            <View
                style={{
                    width: width * 0.90,
                    height: 200,
                    borderRadius: 20,
                    overflow: 'hidden',
                    flexDirection: 'row',
                    marginRight: 16,
                    backgroundColor: backgroundColor,
                }}
            >
                <View style={{ flex: 1, padding: 16, justifyContent: 'space-between' }}>
                    <View
                        style={{
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            borderRadius: 12,
                            paddingVertical: 4,
                            paddingHorizontal: 10,
                            alignSelf: 'flex-start',
                        }}
                    >
                        <Text style={{ color: '#fff', fontSize: 12 }}>{item.offer}</Text>
                    </View>

                    <View>
                        <Text style={{ color: '#fff', fontSize: 25, fontWeight: 'bold' }}>{item.title}</Text>
                        <Text style={{ color: '#e0e0e0', fontSize: 15, marginTop: 4 }}>{item.desc}</Text>
                    </View>

                    <TouchableOpacity
                        style={{
                            backgroundColor: '#3a1c0e',
                            borderRadius: 10,
                            paddingVertical: 6,
                            paddingHorizontal: 12,
                            alignSelf: 'flex-start',
                        }}
                    >
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12 }}>PREBOOK NOW</Text>
                    </TouchableOpacity>
                </View>

                <Image
                    source={{ uri: item.image }}
                    style={{
                        width: '50%',
                        height: '100%',
                    }}
                    resizeMode="cover"
                />
            </View>
        );
    };

    return (
        <PaperProvider>
            <ScrollView>
                <View style={{ flex: 1, backgroundColor: MD2Colors.white }}>
                    <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1469234496837-d0101f54be3e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGFyayUyMHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D' }} style={{ paddingTop: 45, paddingHorizontal: 15, borderBottomLeftRadius: 15, borderBottomRightRadius: 15, overflow: 'hidden', height: 410 }} resizeMode="cover">
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Icons name="navigation-variant" size={24} color={MD2Colors.white} />
                                <Text style={{ fontSize: 20, fontWeight: 'bold', color: MD2Colors.white, marginLeft: 5 }}>
                                    Ram Nagar
                                </Text>
                                <IconButton icon="chevron-down" size={24} iconColor={MD2Colors.grey600} style={{right:10}} onPress={()=> navigation.navigate('Addressscreen')}/>  
                            </View>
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
                        <Searchbar 
                            placeholder="Search for 'locations'"
                            onFocus={()=> navigation.navigate('Dineoutoffersearch')}
                            onChangeText={setSearchQuery}
                            value={searchQuery}
                            style={{
                                borderRadius: 15,
                                backgroundColor: MD2Colors.white,
                                borderColor: "grey",
                                borderWidth: 1
                            }}
                        />
                        <View style={{ flexDirection: 'row', marginTop: 15 }}>
                            <View style={{ flex: 1, justifyContent: 'center' }}>
                                <Text style={{ fontSize: 30, fontWeight: 'bold', color: 'white', textAlign: 'left', marginBottom: 50, marginLeft: 30, fontStyle: 'italic' }}>
                                    It's{'\n'}CAFE{'\n'}Time
                                </Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <View style={{ flexDirection: 'row', marginBottom: 10, gap: 15, marginLeft: 20 }}>
                                    <TouchableOpacity onPress={()=> navigation.navigate('Dineoutoffer')} style={{ width: '43%', height: 87, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center', borderColor: '#fff', borderWidth: 1.5, marginBottom: 16 }}>
                                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12, margin: 5 }}>MIN.{"\n"}20% OFF</Text>
                                        <View style={{ flexDirection: 'row' }}>
                                            <IconButton icon={'chevron-double-right'} size={18} iconColor={MD2Colors.deepOrange600} style={{ alignSelf: 'flex-start', marginRight: 20, right: 15, marginTop: 8 }} />
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={()=> navigation.navigate('Dineoutoffer')} style={{ width: '43%', height: 87, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center', borderColor: '#fff', borderWidth: 1.5, marginBottom: 16 }}>
                                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12, margin: 5 }}>FREE{"\n"}DELIGHTS</Text>
                                        <View style={{ flexDirection: 'row' }}>
                                            <IconButton icon={'chevron-double-right'} size={18} iconColor={MD2Colors.deepOrange600} style={{ alignSelf: 'flex-start', marginRight: 20, right: 15, marginTop: 8 }} />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 15, marginLeft: 20 }}>
                                    <TouchableOpacity onPress={()=> navigation.navigate('Dineoutoffer')} style={{ width: '43%', height: 87, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center', borderColor: '#fff', borderWidth: 1.5, marginBottom: 16 }}>
                                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12, marginTop: 10 }}>CITY'S{"\n"}BEST CAFES</Text>
                                        <View style={{ flexDirection: 'row' }}>
                                            <IconButton icon={'chevron-double-right'} size={18} iconColor={MD2Colors.deepOrange600} style={{ alignSelf: 'flex-start', marginRight: 20, right: 12, bottom: 10 }} />
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={()=> navigation.navigate('Dineoutoffer')} style={{ width: '43%', height: 87, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center', borderColor: '#fff', borderWidth: 1.5, marginBottom: 16 }}>
                                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 12, marginTop: 10 }}>QUICK BITES{"\n"}UNDER 799</Text>
                                        <View style={{ flexDirection: 'row' }}>
                                            <IconButton icon={'chevron-double-right'} size={18} iconColor={MD2Colors.deepOrange600} style={{ alignSelf: 'flex-start', marginRight: 20, right: 12, }} />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </ImageBackground>
                    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
                        <View style={{ backgroundColor: MD2Colors.grey100, borderRadius: 20, padding: 10, elevation: 3 }}>
                            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>
                                Walk-in restaurants nearby
                            </Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                {restaurants.map((item, index) => (
                                    <View
                                        key={index}
                                        style={{
                                            width: 160,
                                            marginRight: 10,
                                            backgroundColor: '#fff',
                                            borderRadius: 20,
                                        }}
                                    >
                                        <View style={{ position: 'relative' }}>
                                            <Image
                                                source={{ uri: item.image }}
                                                style={{
                                                    width: '100%',
                                                    height: 100,
                                                    borderRadius: 15,
                                                }}
                                            />
                                            {/* Favorite Icon */}
                                            <TouchableOpacity
                                                onPress={() => toggleFavorite(index)}
                                                style={{
                                                    position: 'absolute',
                                                    top: 6,
                                                    right: 6,
                                                    backgroundColor: 'beige',
                                                    borderRadius: 10,
                                                    padding: 4,
                                                }}
                                            >
                                                <Icons
                                                    name={item.favorite ? 'heart' : 'heart-outline'}
                                                    size={18}
                                                    color={item.favorite ? 'red' : 'black'}
                                                />
                                            </TouchableOpacity>

                                            <View
                                                style={{
                                                    position: 'absolute',
                                                    bottom: 6,
                                                    left: 6,
                                                    backgroundColor: 'rgba(0,0,0,0.6)',
                                                    borderRadius: 5,
                                                    paddingHorizontal: 6,
                                                    paddingVertical: 2,
                                                }}
                                            >
                                                <Text style={{ color: 'white', fontSize: 12 }}>{item.discount}</Text>
                                            </View>
                                        </View>

                                        <View style={{ paddingVertical: 6 }}>
                                            <Text style={{ fontWeight: 'bold', marginLeft: 10 }}>{item.name}</Text>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 2, marginLeft: 10 }}>
                                                <Text style={{ color: 'green', fontSize: 12 }}>★ </Text>
                                                <Text style={{ fontSize: 12 }}>{item.rating} · {item.distance}</Text>
                                            </View>
                                            <Text style={{ color: 'gray', fontSize: 12, marginLeft: 10 }}>{item.cuisine}</Text>
                                        </View>

                                        <TouchableOpacity
                                           onPress={()=>navigation.navigate('Dineoutpaybill')}
                                            style={{
                                                backgroundColor: '#FFF1EB',
                                                paddingVertical: 6,
                                                borderRadius: 12,
                                                marginTop: 6,
                                                marginBottom: 10,
                                                width: 130, alignSelf: 'center'
                                            }}
                                        >
                                            <Text style={{ color: 'orange', textAlign: 'center', fontWeight: 'bold' }}>
                                                Pay Bill
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>
                    </View>
                    <View style={{ flex: 1, backgroundColor: '#fff' }}>
                        {/* Spotlight Section */}
                        <TouchableOpacity onPress={()=> navigation.navigate('Dineoutrestaurant')} style={{ paddingTop: 20, paddingHorizontal: 16 }}>
                            <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>In the spotlight</Text>
                            <View style={{ height: 200 }}>
                                <Swiper
                                    horizontal
                                    loop
                                    autoplay
                                    autoplayTimeout={4}
                                    showsPagination
                                >
                                    {spotlightData.map((item, index) => (
                                        <View key={index} style={{ paddingRight: 16 }}>
                                            {renderCard({ item, index })}
                                        </View>
                                    ))}
                                </Swiper>
                            </View>
                        </TouchableOpacity>

                        {/* Mind Section */}
                        <View style={{ backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 20 }}>
                            <Text style={{ fontSize: 24, fontWeight: '600', marginBottom: 20 }}>
                                What's on your mind?
                            </Text>

                            {/* Top Row */}
                            <TouchableOpacity onPress={()=>navigation.navigate('Dineoutrestaurant')} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                                {topCards.map((card, index) => (
                                    <View
                                        key={index}
                                        style={{
                                            backgroundColor: '#fdf3e9',
                                            borderRadius: 16,
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: 16,
                                            width: '48%',
                                        }}
                                    >
                                        <Text style={{ fontSize: 16, fontWeight: '500', color: '#000' }}>{card.title}</Text>
                                        <Image
                                            source={{ uri: card.image }}
                                            style={{ width: 55, height: 55, resizeMode: 'contain' }}
                                        />
                                    </View>
                                ))}
                            </TouchableOpacity>

                            {/* Bottom Grid */}
                            <TouchableOpacity onPress={()=>navigation.navigate('Dineoutrestaurant')} style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                                {bottomCards.map((card, index) => (
                                    <View
                                        key={index}
                                        style={{
                                            width: '22%',
                                            backgroundColor: '#fff',
                                            borderRadius: 16,
                                            paddingVertical: 16,
                                            alignItems: 'center',
                                            marginBottom: 16,
                                            elevation: 2,
                                            shadowColor: '#000',
                                            shadowOpacity: 0.1,
                                            shadowRadius: 3,
                                            shadowOffset: { width: 0, height: 1 },
                                            borderWidth: 2.5,
                                            borderColor: MD2Colors.grey400,
                                            height: 140,
                                        }}
                                    >
                                        <Text style={{ fontSize: 14, fontWeight: '800', color: '#000', textAlign: 'center' }}>
                                            {card.title}
                                        </Text>
                                        <Image
                                            source={card.image}
                                            style={{ width: 65, height: 75, marginTop: 10 }}
                                            resizeMode='contain'
                                        />
                                    </View>
                                ))}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={{ flex: 1, padding: 16, backgroundColor: '#fff' }}>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: 12,
                            }}
                        >
                            <Text style={{ fontSize: 20, fontWeight: '600' }}>
                                Where everyone’s dining
                            </Text>
                            <TouchableOpacity onPress={()=>navigation.navigate('Dineoutrestaurant')}>
                                <Text style={{ color: '#f60', fontWeight: '500' }}>View all {'>'}</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {sampleRestaurants.map((item, index) => (
                                <TouchableOpacity 
                                    key={item.id}
                                    onPress={()=> navigation.navigate('Dineoutpaybill')}
                                    style={{
                                        width: 250,
                                        backgroundColor: '#fff',
                                        borderRadius: 16,
                                        marginRight: 16,
                                        overflow: 'hidden',
                                        elevation: 3,
                                        shadowColor: '#000',
                                        shadowOpacity: 0.1,
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowRadius: 4,
                                    }}
                                >
                                    <View>
                                        <Image
                                            source={{ uri: item.image }}
                                            style={{ width: '100%', height: 140, resizeMode: 'cover' }}
                                        />
                                        <TouchableOpacity
                                            onPress={() => Favorite(index)}
                                            style={{
                                                position: 'absolute',
                                                top: 12,
                                                right: 12,
                                                backgroundColor: '#fff',
                                                borderRadius: 20,
                                                padding: 6,
                                            }}
                                        >
                                            <Icons
                                                name={item.favorite ? 'heart' : 'heart-outline'}
                                                size={18}
                                                color={item.favorite ? 'red' : 'black'}
                                            />
                                        </TouchableOpacity>

                                    </View>

                                    <View style={{ padding: 12 }}>
                                        <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
                                        <Text style={{ color: '#555', marginTop: 2 }}>{item.location}</Text>
                                        <Text style={{ color: '#555', marginTop: 2 }}>
                                            {item.cuisines} • {item.price}
                                        </Text>

                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                                            <View
                                                style={{
                                                    backgroundColor: '#eaf5e3',
                                                    borderRadius: 4,
                                                    paddingHorizontal: 6,
                                                    paddingVertical: 2,
                                                    marginRight: 6,
                                                }}
                                            >
                                                <Text style={{ color: '#2c8b2c', fontWeight: '600' }}>
                                                    {item.rating}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>

                                    <View
                                        style={{
                                            backgroundColor: '#fff3ef',
                                            paddingVertical: 6,
                                            paddingHorizontal: 12,
                                            borderTopWidth: 1,
                                            borderTopColor: '#eee',
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <Text style={{ color: '#f60', fontWeight: '500' }}>
                                            {item.offers[0]}
                                        </Text>
                                        <Text style={{ color: '#f60', fontWeight: '500' }}>
                                            {item.offers[1]}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                    <View style={{ flex: 1, paddingTop: 40, backgroundColor: '#fff' }}>
                        <Text style={{ fontSize: 20, fontWeight: '600', marginLeft: 16, marginBottom: 12 }}>
                            Featured this week
                        </Text>

                        <View style={{ height: 320 }}>
                            <Swiper showsPagination={false} loop={true} autoplay={true} autoplayTimeout={4}>
                                {featuredData.map((item, index) => (
                                    <TouchableOpacity onPress={()=>navigation.navigate('Dineoutpaybill')}
                                        key={index}
                                        style={{
                                            marginHorizontal: 20,
                                            borderRadius: 24,
                                            overflow: 'hidden',
                                            backgroundColor: '#fff',
                                            elevation: 4,
                                        }}
                                    >
                                        <Image
                                            source={{ uri: item.image }}
                                            style={{
                                                height: 200,
                                                resizeMode: 'cover',
                                            }}
                                        />
                                        <View
                                            style={{
                                                backgroundColor: '#f5f5f5',
                                                paddingVertical: 16,
                                                paddingHorizontal: 16,
                                                borderBottomLeftRadius: 24,
                                                borderBottomRightRadius: 24,
                                            }}
                                        >
                                            <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{item.name}</Text>
                                            <Text style={{ marginTop: 4, color: '#666' }}>
                                                {item.location} • {item.cuisine} • {item.feature}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </Swiper>
                        </View>
                    </View>
                    <View style={{ flex: 1, padding: 16, backgroundColor: '#fff' }}>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: 12,
                            }}
                        >
                            <Text style={{ fontSize: 20, fontWeight: '600' }}>
                                Yummy on budget
                            </Text>
                            <TouchableOpacity onPress={()=>navigation.navigate('Dineoutrestaurant')}>
                                <Text style={{ color: '#f60', fontWeight: '500' }}>View all {'>'}</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {sampleRestaurants.map((item, index) => (
                                <TouchableOpacity onPress={()=> navigation.navigate('Dineoutpaybill')}
                                    key={item.id}
                                    style={{
                                        width: 250,
                                        backgroundColor: '#fff',
                                        borderRadius: 16,
                                        marginRight: 16,
                                        overflow: 'hidden',
                                        elevation: 3,
                                        shadowColor: '#000',
                                        shadowOpacity: 0.1,
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowRadius: 4,
                                    }}
                                >
                                    <View>
                                        <Image
                                            source={{ uri: item.image }}
                                            style={{ width: '100%', height: 140, resizeMode: 'cover' }}
                                        />
                                        <TouchableOpacity
                                            onPress={() => Favorite(index)}
                                            style={{
                                                position: 'absolute',
                                                top: 12,
                                                right: 12,
                                                backgroundColor: '#fff',
                                                borderRadius: 20,
                                                padding: 6,
                                            }}
                                        >
                                            <Icons
                                                name={item.favorite ? 'heart' : 'heart-outline'}
                                                size={18}
                                                color={item.favorite ? 'red' : 'black'}
                                            />
                                        </TouchableOpacity>

                                    </View>

                                    <View style={{ padding: 12 }}>
                                        <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
                                        <Text style={{ color: '#555', marginTop: 2 }}>{item.location}</Text>
                                        <Text style={{ color: '#555', marginTop: 2 }}>
                                            {item.cuisines} • {item.price}
                                        </Text>

                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                                            <View
                                                style={{
                                                    backgroundColor: '#eaf5e3',
                                                    borderRadius: 4,
                                                    paddingHorizontal: 6,
                                                    paddingVertical: 2,
                                                    marginRight: 6,
                                                }}
                                            >
                                                <Text style={{ color: '#2c8b2c', fontWeight: '600' }}>
                                                    {item.rating}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>

                                    <View
                                        style={{
                                            backgroundColor: '#fff3ef',
                                            paddingVertical: 6,
                                            paddingHorizontal: 12,
                                            borderTopWidth: 1,
                                            borderTopColor: '#eee',
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <Text style={{ color: '#f60', fontWeight: '500' }}>
                                            {item.offers[0]}
                                        </Text>
                                        <Text style={{ color: '#f60', fontWeight: '500' }}>
                                            {item.offers[1]}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                    <View style={{ padding: 16 }}>
                        <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 12 }}>
                            Popular locations
                        </Text>
                        <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }} onPress={()=> navigation.navigate('Dineoutrestaurant')}>
                            {locations.map((loc, index) => (
                                <View
                                    key={index}
                                    style={{
                                        aspectRatio: 1,
                                        flex: 1,
                                        backgroundColor: loc.bgColor,
                                        borderRadius: 20,
                                        marginHorizontal: index === 1 ? 8 : 0,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        position: 'relative',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <Text
                                        style={{
                                            position: 'absolute',
                                            fontSize: 80,
                                            color: loc.overlayColor,
                                            opacity: 0.3,
                                            fontWeight: '900',
                                        }}
                                    >
                                        {loc.overlayLetter}
                                    </Text>
                                    <Text
                                        style={{
                                            fontWeight: '700',
                                            color: loc.textColor,
                                            textAlign: 'center',
                                            zIndex: 1,
                                            fontSize: 20
                                        }}
                                    >
                                        {loc.name}
                                    </Text>
                                </View>
                            ))}
                        </TouchableOpacity>
                    </View>
                    <View style={{ flex: 1, padding: 16, backgroundColor: '#fff' }}>
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: 12,
                            }}
                        >
                            <Text style={{ fontSize: 20, fontWeight: '600' }}>
                                Within 5km
                            </Text>
                            <TouchableOpacity onPress={()=>navigation.navigate('Dineoutrestaurant')}>
                                <Text style={{ color: '#f60', fontWeight: '500' }}>View all {'>'}</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {sampleRestaurants.map((item, index) => (
                              <TouchableOpacity onPress={()=> navigation.navigate('Dineoutpaybill')}>
                                <View
                                    key={item.id}
                                    style={{
                                        width: 250,
                                        backgroundColor: '#fff',
                                        borderRadius: 16,
                                        marginRight: 16,
                                        overflow: 'hidden',
                                        elevation: 3,
                                        shadowColor: '#000',
                                        shadowOpacity: 0.1,
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowRadius: 4,
                                    }}
                                >
                                    <View>
                                        <Image
                                            source={{ uri: item.image }}
                                            style={{ width: '100%', height: 140, resizeMode: 'cover' }}
                                        />
                                        <TouchableOpacity
                                            onPress={() => Favorite(index)}
                                            style={{
                                                position: 'absolute',
                                                top: 12,
                                                right: 12,
                                                backgroundColor: '#fff',
                                                borderRadius: 20,
                                                padding: 6,
                                            }}
                                        >
                                            <Icons
                                                name={item.favorite ? 'heart' : 'heart-outline'}
                                                size={18}
                                                color={item.favorite ? 'red' : 'black'}
                                            />
                                        </TouchableOpacity>

                                    </View>

                                    <View style={{ padding: 12 }}>
                                        <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
                                        <Text style={{ color: '#555', marginTop: 2 }}>{item.location}</Text>
                                        <Text style={{ color: '#555', marginTop: 2 }}>
                                            {item.cuisines} • {item.price}
                                        </Text>

                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                                            <View
                                                style={{
                                                    backgroundColor: '#eaf5e3',
                                                    borderRadius: 4,
                                                    paddingHorizontal: 6,
                                                    paddingVertical: 2,
                                                    marginRight: 6,
                                                }}
                                            >
                                                <Text style={{ color: '#2c8b2c', fontWeight: '600' }}>
                                                    {item.rating}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>

                                    <View
                                        style={{
                                            backgroundColor: '#fff3ef',
                                            paddingVertical: 6,
                                            paddingHorizontal: 12,
                                            borderTopWidth: 1,
                                            borderTopColor: '#eee',
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <Text style={{ color: '#f60', fontWeight: '500' }}>
                                            {item.offers[0]}
                                        </Text>
                                        <Text style={{ color: '#f60', fontWeight: '500' }}>
                                            {item.offers[1]}
                                        </Text>
                                    </View>
                                </View>
                              </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                    <View>
                        <Text style={{ fontSize: 22, fontWeight: 'bold', margin: 15 }}>Explore quick cravings</Text>
                        <FlatList
                            data={Data}
                            keyExtractor={(item) => item.id}
                            renderItem={renderitem}
                            horizontal={true}
                            showsHorizontalScrollIndicator={true}
                            contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 20 }}
                        />
                    </View>
                    <SafeAreaView style={{ flex: 1 }}>
                        <View style={{ bottom: 10, position: 'absolute', left: 0, right: 0, paddingHorizontal: 10 }}>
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
                            style={{ margin: 0 }}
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
                                                // Apply filters logic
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
                        style={{ margin: 0 }}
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
                    <FlatList
                        ref={flatListRef}
                        data={restaurantData}
                        keyExtractor={(item) => `restaurant-${item.id}`}
                        renderItem={({ item }) => (
                            <TouchableOpacity onPress={() => navigation.navigate('')}>
                                <Card
                                    name={item.name}
                                    address={item.address}
                                    images={item.images}
                                    offer={item.offer}
                                />
                            </TouchableOpacity>
                        )}
                        contentContainerStyle={{ paddingBottom: 200 }}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                    />
                </View>
            </ScrollView>
        </PaperProvider>
    );
};