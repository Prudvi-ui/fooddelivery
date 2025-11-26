import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image,ScrollView,Alert,Linking} from 'react-native';
import { MD2Colors, Card, IconButton, TextInput,Divider} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Referandearn({ navigation }) {
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [visible, setVisible] = useState(false);
    const handleCallPress = () => {
        Linking.openURL('tel:9390836949'); 
        setVisible(false);
      };
    const faqData = [
        {
          question: 'What is Swiggy Gift Voucher?',
          answer:
            'A Swiggy Gift Voucher or Swiggy Money voucher is a pre-paid voucher that can be used to add balance to Swiggy Money, which can be used to pay for all Swiggy orders. Its a great way to give someone the gift of choice!',
        },
        {
            question: 'How do I purchase Swiggy gift voucher?',
            answer:
               'You can purchase a Swiggy gift voucher on the Swiggy app. Simply select the amount you want to give, add a message and pay like you would with any other product.',
        },
        {
            question: 'How do I share Swiggy gift voucher to someone?',
            answer:
                'Once you make payment and complete the purchase of Swiggy gift voucher, you will get a redeem link to share it with your loved ones.',
          },
          {
            question: 'What exactly does the recipient receive when I send a Swiggy gift voucher?',
            answer:
                'On the date of your purchase, you will share the voucher with a message and redemption link with the recipient. You can choose from various apps (WhatsApp, Instagram, email etc.) to share the gift voucher details.',
          },
          {
            question: 'I just received a Swiggy gift voucher. How do I use it?',
            answer:
                'If you have received a message with a redeem link, then simply click on the redeem link and claim the voucher. The amount of the gift voucher will be added to your Swiggy Money\n',
          },
          {
            question: 'What should I do, if I have not received or lost the Swiggy gift voucher details?',
            answer:
              'You would have received an SMS what the redemption link of the Swiggy gift voucher. Alternatively, you can reach out to Swiggy support team.',
          },
          {
            question: 'Can I use Swiggy gift voucher to purchase another gift voucher?',
            answer:
               'No, gift voucher cannot be used to purchase other gift voucher.',
          },
          {
            question: 'Can I use Swiggy gift voucher to pay for shipping?',
            answer:
                'Yes, gift voucher can be used to pay for shipping as well as products.',
          },
          {
            question: 'Does Swiggy gift voucher expire?',
            answer:
              'Swiggy gift vouchers will have a validity and the same will be communicated at the time of purchase to you.',
          },
          {
            question: 'Can I use Swiggy gift voucher to place any order on Swiggy?',
            answer:
                'No, Swiggy gift vouchers have to be redeemed to Swiggy Money first. Then Swiggy Money can be used to pay for the orders on Swiggy.',
          },
          {
            question: 'Can I use Swiggy Money, after redeeming a Swiggy gift voucher, on multiple orders?',
            answer:
                 'Yes, you can use Swiggy Money on multiple orders until the balance is depleted.',
          },
    ];
    
    return (
        <ScrollView style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
            <View style={{ position: 'relative', backgroundColor: '#261342' }}>
                <Image source={require('../Images/refer.jpeg')} style={{ height: 280, width: '100%', top: 50 }} />
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ position: 'absolute', top: 10, left: 4, zIndex: 1 }}>
                    <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.white} style={{ top: 40, right: 13 }} />
                </TouchableOpacity>
            </View>
            <View style={{ backgroundColor: 'white', boderRadius: 15, margin: 10, borderRadius: 15, marginTop: 80 }}>
                <Text style={{ fontSize: 19, margin: 15 }}>Invite your friends to order food from Swiggy</Text>
                <TouchableOpacity style={{ backgroundColor: MD2Colors.deepOrange500, padding: 15, borderRadius: 15, margin: 15 }}>
                    <Text style={{ color: 'white', textAlign: 'center', fontSize: 18, fontWeight: 'bold' }}>Refer Now</Text>
                </TouchableOpacity>
                <View style={{ borderBottomWidth: 1, borderColor: '#ccc', borderStyle: 'dashed', marginVertical: 20 }} />
                <Text style={{ fontSize: 15, bottom: 15, color: MD2Colors.grey600, margin: 15, left: 10,alignSelf:'center'}}>
                    Find Friends by sharing us your{' '}
                    <TouchableOpacity
                       onPress={() => {
                        Alert.alert(
                          'Permission Request',
                          'Allow Swiggy to access your contacts?',
                          [
                            {
                                text: 'Allow',
                                onPress:handleCallPress,
                              },
                            {
                              text: "Don't Allow",
                              style: 'cancel',
                            },
                          ],
                          { cancelable: false }
                        );
                      }}
                    >                    
                        <Text style={{ color: MD2Colors.deepOrange500, fontWeight: 'bold', fontSize: 16, textDecorationLine: 'underline', top: 5 }}>Contact List</Text>
                    </TouchableOpacity>
                </Text>
            </View>
            <View style={{ backgroundColor: 'white', boderRadius: 15, margin: 10, borderRadius: 15}}>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>FAQ</Text>
                <Card style={{ backgroundColor: MD2Colors.white, marginHorizontal: 15,marginTop:15}}>
                    <View style={{ padding: 20 }}>
                        {faqData.map((item, index) => (
                          <View key={index} style={{ marginBottom: 10 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Text style={{ fontWeight: '500', fontSize: 15, flex: 1, paddingRight: 10 }}>{item.question}</Text>
                              <IconButton
                                icon={expandedIndex === index ? 'chevron-up' : 'chevron-down'}
                                iconColor={MD2Colors.grey500}
                                onPress={() => setExpandedIndex(expandedIndex === index ? null : index)}
                              />
                            </View>
                            {expandedIndex === index && (
                              <Text style={{ marginTop: 5, color: 'grey' }}>{item.answer}</Text>
                            )}
                            <Divider style={{ marginVertical: 10 }} />
                          </View>
                        ))}
                    </View>
                </Card>
            </View>
        </ScrollView>
    );
};