import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggyonefaq({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'Is there a limit on the number of devices I can use Swiggy One on?',
          answer:
            'Yes. Swiggy One membership can be used only on 2 devices at a time from 8th Feb onwards. Swiggy One memberships are priced for individual and personal usage. Having a 2 device limit helps us curb disproportionate usage of benefits and ensures the sustainability of the pricing we offer to all our consumers.',
        },
        {
            question: 'Is there a minimum bill value to avail Swiggy One Pre-Book offers on Dineout?',
            answer:
               'No there is no minimum bill value required to avail Swiggy One Pre-Book offers on Dineout pre-book restaurants.',
        },
        {
            question: 'Is there a limit on free deliveries or extra discounts?',
            answer:
              'With Swiggy One, you enjoy unlimited free deliveries on food orders and Instamart orders. Additionally, you can avail pre-book deals at select Dineout restaurants. Plus, you receive extra discounts on food delivery and Genie, on top of other regular offers.',
          },
          {
            question: 'Can I club Swiggy One extra discount with other offers? Is there an upper limit?',
            answer:
              'As a Swiggy One member, you have exclusive access to member only extra discouts of up to 30% on select food delivery restaurants.',
          },
          {
            question: 'Is Swiggy One available in all cities ?',
            answer:
              'Currently Swiggy One is available in select cities only.',
          },
          {
            question: 'Is there a minimum order value to avail extra discount?',
            answer:
              'Extra discounts with Swiggy One are auto-applied when you meet the minimum order value criteria of the restaurant. The minimum order value of each restaurant may vary from one restaurant to another. Please note that extra discounts are flat discounts with no upper limit which are exclusively available only for One members.',
          },
          {
            question: 'Can I cancel, pause or transfer my membership?',
            answer:
              'Currently, there is no means of cancelling/pausing/transferring your Swiggy One membership. We are working on this and will ensure we are able to serve you better in the near future.',
          },
          {
            question: 'On which platforms can I use my Swiggy One benefits?',
            answer:
              'Swiggy One benefits can be availed when ordering through Android, iOS and mobile web but not on desktop.',
          },
          {
            question: 'Is Instamart available in all locations?',
            answer:
              'Instamart is available in select location, we are rolling it out to more locations soon. You enjoy free delivery above INR 199 in all active Instamart locations.',
          },
          {
            question: 'What is the Swiggy One Pre Book offers on Dineout?',
            answer:
              'Swiggy One members get exclusive access to pre-book offers which gives up to 50% off on Dineout. Members can pre-book deal on any pre-book eligible restaurants and avail them via Swiggy Dineout.',
          },
          {
            question: 'How can I avail Swiggy One Pre-book offers on Dineout?',
            answer:
              'Pre-book offers are exclusively available for Swiggy One or One Lite members. Members can open Swiggy app, tap on Swiggy Dineout, pre-book deal on any pre-book eligible restaurants. On the day of deal redemption, avail pay via Swiggy Dineout to avail the offer.',
          },
          {
            question: 'Are the Swiggy One extra discounts applicable on all Genie deliveries?',
            answer:
              'Yes, the extra discount of Flat 5% off is applicable on all types of Genie deliveries (including Pick up & drop and Order anything from store)',
          },
          {
            question: 'Is there a minimum order value to avail the Swiggy One extra discount on Genie?',
            answer:'No there is no minimum order value to avail Flat 5% off on Genie orders.',
          },
          {
            question: 'Are Swiggy One extra discounts on Genie applicable on the store bill?',
            answer:
              'No, the extra discount of flat 5% off is applicable only on the delivery fee, not on the bill value of items purchased.',
          },
          {
            question: 'What are One Privileges?',
            answer:
              'One Privileges is a new proposition for Swiggy One members, offering a variety of high-quality, time-limited offers from Swiggy and third-party brands. These offers are intended to enhance the overall membership value by providing members with additional benefits.',
          },
          {
            question: 'Which users will have access to One Privileges, and how many privileges are offered per user?',
            answer:
              'All Swiggy One members will have access to One Privileges at any given time. These privileges are mostly third-party offers, and the specific offers might vary among users depending on partner discretion.',
          },
          {
            question: 'How can members access and redeem their One Privileges?',
            answer:
              'Members can access their privileges through the dedicated Privileges section on the Swiggy One membership pages within the Swiggy app. To redeem an offer, members can unlock their unique code in the One Privileges page which can be accessed by clicking on "View All" on the Privileges section on the One pages. They can then redirect to partner apps to redeem the benefits.',
          },
          {
            question: 'What is the validity of the offers available under One Privileges?',
            answer:
              'Each offer comes with a unique coupon code valid until the offers expiry date. However, if your One Membership expires, you will no longer be able to access the code on the Swiggy App. To do that, you will have to renew your One Membership.',
          },
        {
            question:'Is there a minimum order value above which the surge fee is waived?',
            answer:
               'Yes, on Instamart, the surge fee is waived for orders above Rs 399. If your order exceeds this amount, you wont incur any late-night surcharge or surge fee, which may apply during high demand, bad weather, or special occasions.',
        },
    ];
   return(
    <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
        <TouchableOpacity onPress={()=>navigation.goBack()}>
            <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:43}}>Help & Support</Text>
            </View>
        </TouchableOpacity>
        <ScrollView>
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>Swiggy One FAQs</Text>
            <View style={{backgroundColor: 'white',marginTop:10}}>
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
    </View>
   );
};