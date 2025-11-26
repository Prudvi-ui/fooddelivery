import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Legaltermsconditions({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'Terms and Conditions for Guiltfree Monday',
          answer:
            'By participating to avail this Offer, all User(s) agree to be bound by the Terms of Use (https://www.swiggy.com/terms-and-conditions), Privacy Policy (https://www.swiggy.com/privacy-policy) and other relevant Swiggy policies and documentations that are available on the Platform including any modifications, alterations or updates that Swiggy (hereinafter referred to as "We" "Us", or "Swiggy") make (collectively referred to as "Swiggy T&Cs")',
        },
        {
            question: 'T&C for Mega Savings Festival Order & Win Daily',
            answer:
               'By participating in this activity, all participant User(s) (defined below) agree to be bound by these terms and conditions ("T&Cs"), the Terms of Use, Privacy Policy and other relevant Swiggy policies and documentations that are available on www.swiggy.com and on its mobile application ("Platform") including any modifications, alterations or updates that We make (together "Swiggy T&Cs).',
        },
        {
            question: 'T&C for Instamart Weekend Supermarket Dineout Vouchers',
            answer:
              'Details of the Offer:\n'+
              'This offer ("Offer") commences at 12:01 A.M on 15th of April 2023 and will remain live until 11:59 PM on 16th of April, 2023 ("Offer Period") on the Platform. Eligibility of this Offer is only of Instamart users (hereinafter referred to as "You", "Your" or "User") subject to and in accordance with the T&Cs mentioned below -\n'+
              'Eligibility criteria:\n'+
              'The minimum order value (of one order) on Instamart shall be of INR 599/- (Rupees Five Hundred and Ninety Nine only) and the order must be successfully delivered ("Order").\n'+
              'Every three hundredth User (300th, 600th, 900th....... 75000th) upto 250 such Users each day i.e. on 15th and 16th April, 2023, who successfully places the Order during the Offer Period, will be eligible to get a Dineout discount voucher* (of 20% upto INR 400 off) ("Voucher") which they can avail exclusively on the restaurants listed on the Dineout application subject to the terms and conditions of the said Voucher (each a "Voucher Recipient").\n'+
              'We reserve the right to suspend the Offer for/on a particular day during the Offer Period, or if and when the Voucher Recipients for the day have been selected basis the terms herein.\n'+
              'Relevant terms and conditions:\n'+
              'The minimum order value of the Order shall be INR 599/-(Rupees Five Hundred and Ninety Nineonly) which shall be a sum of on the selling price of the products offered on Instamart without discounts, handling fee, delivery fee, any coupon application etc.\n'+
              'This Offer is valid in the following cities only:\n'+
              'Ahmedabad, Bangalore, Goa, Chandigarh, Dehradun, Delhi, Hyderabad, Indore, Jaipur, Kochi, Kolkata',
        },
          {
            question: 'T&C for Weekend Supermarket IM Vouchers Contest',
            answer:
              'By participating in this activity, all participant User(s) (defined below) agree to be bound by these terms and conditions ("T&Cs"), the Terms of Use, Privacy Policy and other relevant Swiggy policies and documentations that are available on www.swiggy.com and on its mobile application ("Platform") including any modifications, alterations or updates that We make (together "Swiggy T&Cs").\n'+
              'Details of the Offer:\n'+
              'This offer ("Offer") commences at 12:01 A.M on 24th of June 2023 and will remain live until 11:59 PM on 25th of June, 2023 ("Offer Period") on the Platform. Eligibility of this Offer is only of Instamart users (hereinafter referred to as "You", "Your" or "User") subject to and in accordance with the T&Cs mentioned below -\n'+
              'Eligibility criteria:\n'+
              'The minimum order value (on purchase of products from Nivea) on Instamart shall be of INR 199/- (Rupees Five Hundred and Ninety Nine only) and the order must be successfully delivered ("Order").\n'+
              'Every three two-fiftieth User (250th, 500th, 750th. 75000th) up to 15 such Users each day i.e. on 24th and 25th June, 2023, who successfully places the Order during the Offer Period, will be eligible to get a Instamart Voucher worth Rs 1000 ("Voucher) which they can avail exclusively on the restaurants listed on the Instamart application subject to the terms and conditions of the said Voucher (each a "Voucher Recipient).\n'+
              'We reserve the right to suspend the Offer for/on a particular day during the Offer Period, or if and when the Voucher Recipients for the day have been selected basis the terms herein.\n'+
              'To be eligible to participate in the Offer, You need to also fulfill the following criteria:\n'+
              'You are competent to contract as mandated by the Inalinn C~~+ A+ 1073 ~~~hall ha af minims',
          },
          {
            question: 'T&C for Head & Shoulders Dyson Airwrap Complete Hairstyler Contest',
            answer:
              'By participating in this activity, all participant User(s) (defined below) agree to be bound by these terms and conditions ("T&Cs"), the Terms of Use, Privacy Policy and other relevant Swiggy policies or documentations that are available on www.swiggy.com and its mobile application ("Platform") including any modifications, alterations or updates that We make (together "Swiggy T&Cs").\n'+
              'Details of the Campaign:\n'+
              'We, in collaboration with Proctor & Gamble Home Products Private Limited ("P&G) are introducing this campaign ("Campaign"), which commences at 10:00 AM on 21st July, 2023 until 11:59 PM on 25th July, 2023 on the Platform ("Campaign Period"). Entry into this Campaign is only open to Swiggy registered users, who participate in the Campaign (hereinafter referred to as "You", "Your" or "User") subject to and in accordance with the T&Cs mentioned below\n'+
              'a. Steps to participate: To participate in the Campaign during the Campaign Period, the User needs to place an order of minimum cart value of INR 500/- (Rupees Five Hundred Only) on Instamart containing either (or all) products of the following brands- Head and Shoulders, Pantene or Herbal Essence ("Branded Product(s)") and the said order should have been delivered successfully ("Order/s"). The minimum order value of the Order and the Branded Products should be INR 500/- (Rupees Five Hundred only) before any coupon discounts have been applied but after all item level discounts have been deducted/applied.\n'+
              'b. Every 111th User up till five (5) such Users (i.e 111th, 222nd, 333rd, 444th, and 555th) who successfully place the Orders during the Campaign Period will be gifted a Prize (defined hereinafter) in the manner stated below (each a "Prize Recipient").',
          },
          {
            question: 'T&C for Ariel & Tide Washing Machine Contest',
            answer:
              'By participating in this activity, all participant User(s) (defined below) agree to be bound by these terms and conditions ("T&Cs"), the Terms of Use, Privacy Policy and other relevant Swiggy policies or documentations that are available on www.swiggy.com and its mobile application ("Platform") including any modifications, alterations or updates that We make (together "Swiggy T&Cs").\n'+
              '1. Details of the Campaign:\n'+
              'We, in collaboration with Proctor & Gamble Home Products Private Ltd "P&G") are introducing the this campaign ("Campaign"), which commences at 10:00 AM on 26th July, 2023 until 11:59 PM on 31st July, 2023 on the Platform ("Campaign Period"). Entry into this Campaign is only open to Swiggy registered users, who participate in the Campaign (hereinafter referred to as "You", "Your" or "User") subject to and in accordance with the T&Cs mentioned below\n'+
              'a. Steps to participate: To participate in the Campaign during the Campaign Period, the User needs to place an order of minimum cart value of INR 500/- (Rupees Five Hundred Only)on Instamart containing any Ariel or Tide product ("Branded Product(s)") and the said order should have been delivered successfully ("Order(s)"). The minimum order value of the Order and the Branded Products should be INR 500/- (Indian Rupees Five Hundred only) before any coupon discounts have been applied but after all item level discounts have been deducted/applied.\n'+
              'b. Every 333rd User up till ten (10) such Users (i.e 333rd, 666th, 999th 1332nd, 1665th and so on) who successfully place the Order during the Campaign Period will be gifted a Croma Voucher (defined hereinafter) as stated below ("Prize Recipient(s)").',
          },
          {
            question: 'T&Cs for Amazon offer',
            answer:
              'General Terms & Conditions:\n'+
              '1. A minimum order value of Rs 499 and payment through Amazon Pay is required to qualify into the raffle. [MOV-The total item price after all item level discounts and before any coupon discounts]\n'+
              '2. Winning Criteria:\n'+
              '1 Daily Winner winning the iPhone will be selected based on the order rank. Every 800th Order on that day paid via Amazon Pay will be declared as the winner of that day.\n'+
              '3. Only Delivered Orders of Rs 499 paid via Amazon pay will be considered.\n'+
              '4. The winner will not repeat. For example if a winner wins on Day 1, they cannot win again during the duration of the campaign.\n'+
              '5. The prizes will be delivered within 30 days of the contest end date (15th September 2023)\n'+
              '6. Winners will get a call from our support team confirming their win\n'+
              '7. The 128 GB Iphone 14 Variant will be given to the user. The color would be basis availability',
          },
          {
            question: 'T&C for Swiggy HDFC Bank Credit card -General',
            answer:
              'read the consent and general terms and conditions for Swiggy HDFC Bank credit card',
          },
          {
            question: 'T&C for Swiggy HDFC Bank Credit card - MITC',
            answer:
              'read the Most important terms and conditions for Swiggy HDFC Bank credit card',
          },
          {
            question: 'T&C for Swiggy HDFC Bank Credit card - Swiggy Money',
            answer:
              'read the terms and conditions for Swiggy Money for Swiggy HDFC Bank credit card',
          },
          {
            question: 'T&C for Swiggy HDFC Bank Credit card - Video KYC',
            answer:
              'read the video kyc terms and conditions for Swiggy Money for Swiggy HDFC Bank credit card',
          },
          {
            question: 'T&Cs for Swiggy Cricket Cards',
            answer:
              'These terms and conditions (including the terms of use accessible at https://www.swiggy.com/terms-and-conditions) (collectively the "Terms") constitute the complete set of terms and conditions applicable to the "Swiggy Cricket Cards Campaign" ("Campaign") organised by Bundl Technologies Private Limited, a private company established under the laws of India having its registered office at No.55 Sy No.8-14, Ground Floor, I&amp; J Block, Embassy Tech Village, Outer Ring Road, Devarbisanahalli, Bengaluru 560103 ("Swiggy"). The prizes include discount coupons to be redeemed on the Swiggy app ("Coupon"), cricket merchandise and a Volkswagen Taigun (hereinafter collectively "Prize(s)). Please read these Terms carefully as they describe the conditions under which the participant ("You", "or "Participant") is allowed to participate in the Campaign. The Terms may be updated or amended from time to time, so you are encouraged to check back periodically. Your use of the Swiggy mobile application and/or the website ("Swiggy App") and participation in the Campaign affirms (i) your acceptance of these Terms and (ii) your confirmation that you meet all eligibility criteria for participation.',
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
        <ScrollView contentContainerStyle={{paddingBottom:90}}>
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>LEGAL</Text>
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