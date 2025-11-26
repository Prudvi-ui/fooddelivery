import React,{useState} from 'react';
import { View, Text, TouchableOpacity,ScrollView} from 'react-native';
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';
export default function Swiggyhdfccreditfeatures({navigation}) {
    const [expandedIndex, setExpandedIndex] = useState(null); 
    const faqData = [
        {
          question: 'Where will the cashback be available?',
          answer:
            'Starting 21st June, cashback will be directly credited to your card statement each month, appearing in the following months statement.\n'+
            'Swiggy Lifetime Free Pricing Offer\n'+
            '1. Offer is valid for only select few customers who started to apply for the card post 6th May 2024 onwards.\n'+
            'Existing cards that were issued before 6th May 2024/ Or customers who had started applying for the card before 6th May 2024 from Swiggy app, they cannot be converted to LTF offer\n'+
            '2. This offer is only applicable to the recipient communicated by Swiggy\n'+
            '3. The Lifetime free offer will be applied to the card within 90 days of the card issuance month.\n'+
            '4. Customer will be eligible for the LTF on activation within the first 37 days from card issuance date.\n'+
            '5. This lifetime free offer is time bound and subject to change. Swiggy reserves the right at any time, without prior notice to add, alter, modify, change or vary all or any of these terms and conditions or to replace wholly or in part, the above offer by another offer, whether similar to above offer or not, or to withdraw it altogether.\n'+
            '6. Swiggy holds the discretionary right to determine the users where this offer will be applicable. This offer is not valid if the credit card has been applied through any other channel beyond Swiggy app\n'+
            '7. Product Benefits linked to getting INR 500 Swiggy Money voucher or 500 worth of discount coupons upon applying for the card will not be applicable for consumers getting the LifeTimeFree card\n'+
            '8. Issuance of the credit card is subject to completeness of verified customer data including the declared company name and approval on the credit card application.',
        },
        {
            question: 'What if i have multiple Swiggy accounts?',
            answer:
               'If you have multiple Swiggy accounts, you must use the same mobile number registered on the Swiggy app and apply through the Swiggy account where you see the lifetime free offer to get the lifetime free card.',
        },
        {
            question: 'What categories of Swiggy will I get the 10% cashback on?',
            answer:
              'You will get 10% cashback on these offerings by Swiggy: Food, Instamart, Dineout & Genie. The latest list of categories that the card supports cashback for will be updated here by Swiggy. A minimum order value of Rs 100 is needed to be eligible to get cashbacks with this card.',
          },
          {
            question: 'What type of online spends will I get 5% cashback on?',
            answer:
              'You will get 5% cashback on online spends on the following: (i) Apparels (ii) Electronics (iii) Entertainment (iv) Online pet stores (v) Local cabs (vi) Department stores (vii) Home decor (viii) Pharmacies (ix) Personal care (x) Discount stores. You can reach out to HDFC Bank at 18602026161 for the most up to date list of exclusions.',
          },
          {
            question: 'What are other spends that I get 1% cashback on?',
            answer:
              'You will get 1% cashback on offline spends & other online food, grocery, dining platforms',
          },
          {
            question: 'Which spends are excluded from receiving cashback?',
            answer:
              'You will not get any cashback on spends on these categores: Rent, Utilities, Fuel, Insurance, EMI, Wallet loads, Jewelry, Govt bills & services.',
          },
          {
            question: 'How do I use the card on Swiggy?',
            answer:
              '"You can use this card on Swiggy just like any other payment method.\n'+
              'Add it as a payment method while paying for an order or via your Accounts page\n'+
              'Tokenise & save card on Swiggy automatically via the HDFC Bank MyCards application (powered securely with Juspay)"',
          },
          {
            question: 'What are the joining/annual fees of this card?',
            answer:
              'Joining/Renewal fee of INR 500 + GST is chargeable for this card. It will be waived-off from the second year if you spends more than INR 2 lakhs in a year.\n'+
              'For lifetime free offer the annual fees and joining fees will be INR O\n'+
              'For detailed all fees and charges, please refer MITC on HDFC Bank website and the Lifetime free offer terms and condition above',
          },
          {
            question: 'Where all can I use this cashback?',
            answer:
              'The cashback earned for a statement cycle will be automatically visible in next month statement, for e.g credit statements generated on 1st July for the period of 1st June to 3th June the cashback will be visible on statement generated on 1st July.',
          },
          {
            question: 'How do I use Swiggy Money? Do I have to register?',
            answer:
              'No registration is needed separately for Swiggy Money',
          },
          {
            question: 'Where is the cashback credited and how does a cardholder redeem cashback?',
            answer:
              'Starting 21st June, cashback will be credited to your card statement each month',
          },
          {
            question: 'Can I utilise the Swiggy HDFC Bank credit card GV amount and Swiggy Money Wallet value simultaneously?',
            answer:
              'There is no separate balance',
          },
          {
            question: 'Are there any limits on cashback I get with this card?',
            answer:
              '"Cashback limits as per categories are as follows:\n'+
              'For the 10% category, the cashback limit is Rs 1500 per month\n'+
              '- For the 5% category, the cashback limit is Rs 1500 per month\n'+
              '- For the 1% category, the cashback limit is Rs 500 per month"',
          },
          {
            question: 'Will I get 3 month Swiggy ONE membership every year when I renew my card?',
            answer:
              'No. You will receive a complimentary 3 month Swiggy One as a one time benefit when you activate your card.',
          },
          {
            question: 'What happens if I have an issue with my welcome benefit "Swiggy One membership"?',
            answer:
              'Complimentary Swiggy One Membership for 3 Months on card activation as per latest RBI guidelines. In case the cardholder is already a Swiggy One member, the membership will be extended for next 3 months. You can reach out to Swiggy support via chat for any queries\n'+
              'Swiggy One Membership is a premium subscription-based rewards & loyalty program for Swiggy users. It offers exclusive benefits, over and above the regular ongoing offers. It provides special offers across restaurants, Instamart, Dineout and Genie order on Swiggy including free delivery and exclusive discounts from select restaurants',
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
            <Text style={{fontSize:18,fontWeight:'500',marginTop:40,marginLeft:20}}>HDFC CREDIT CARD FEATURES</Text>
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