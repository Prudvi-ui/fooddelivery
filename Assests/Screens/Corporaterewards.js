import React, { useState } from 'react';
import { View, Text, TouchableOpacity,Image} from 'react-native';
import { MD2Colors, Card, IconButton, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Corporaterewards({ navigation }) {
    const [email, setEmail] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [otpSent, setotpSent] = useState(false);
    const handleGetOtp = () => {
        const validDomains = ['@company.com', '@example.org'];
        const isCorporateEmail = validDomains.some(domain => email.endsWith(domain));

        if (isCorporateEmail) {
            setotpSent(true);
            setErrorMsg('');
        } else {
            setotpSent(false);
            setErrorMsg('Your company is not onboarded with us. Please email us at swiggyforwork@swiggy.in.');
        }
    };
    return (
        <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
            <View style={{ position: 'relative', backgroundColor: '#261342' }}>
                <Image
                    source={require('../Images/Corporate.jpg')}
                    style={{ height: 280, width: '100%', top: 50}}
                />
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ position: 'absolute', top: 10, left: 10, zIndex: 1 }}
                >
                    <IconButton
                        icon="arrow-left"
                        size={30}
                        iconColor={MD2Colors.white}
                        style={{ backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, top: 40, right: 13 }}
                    />
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 20, fontWeight: '500', margin: 10, marginTop: 60}}>VERIFY YOUR WORK EMAIL</Text>
                <View style={{ backgroundColor: MD2Colors.grey500, flex: 1, height: 1,top:40}} />
            </View>
            <Card style={{ margin: 10, backgroundColor: MD2Colors.white }}>
                <TextInput
                    label="Enter your email ID"
                    mode="outlined"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType='email-address'
                    outlineColor={MD2Colors.grey300}
                    activeOutlineColor={MD2Colors.orange500}
                    style={{ margin: 10 }}
                />
                {errorMsg ? (
                    <Text style={{ color: 'red', marginTop: 5 }}>{errorMsg}</Text>
                ) : null}
                {otpSent ? (
                    <Text style={{ color: 'green', marginTop: 5 }}>OTP sent! Check your email</Text>
                ) : null}
                <TouchableOpacity
                    style={{
                        backgroundColor: email ? MD2Colors.orange500 : MD2Colors.grey400,
                        paddingVertical: 15,
                        borderRadius: 12,
                        alignItems: 'center',
                        margin: 8
                    }}
                    onPress={handleGetOtp}
                >
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#fff' }}>Get OTP</Text>
                </TouchableOpacity>
            </Card>
            <View style={{ flexDirection: 'row' }}>
                <Text style={{ fontSize: 20, fontWeight: '500', margin: 10, marginTop: 25 }}>HOW IT WORKS</Text>
                <View style={{ backgroundColor: MD2Colors.grey500, flex: 1, height: 1,top:40}} />
            </View>
            <Card style={{ marginTop: 30, backgroundColor: MD2Colors.white, margin: 10, padding: 15 }}>
                <Text style={{ fontSize: 16, marginBottom: 15 }}>
                    1. Enter your work email ID & click "Get OTP."
                </Text>
                <Text style={{ fontSize: 16, marginBottom: 15 }}>
                    2. Check your email for the OTP.
                </Text>
                <Text style={{ fontSize: 16, marginBottom: 10 }}>
                    3. Enter OTP to verify & enjoy your offers!
                </Text>
            </Card>
            <TouchableOpacity onPress={()=> navigation.navigate('Faqscorporaterewards')}>
              <Text style={{fontSize:18,fontWeight:'bold',margin:10,marginTop:80,color:MD2Colors.deepOrange500,alignSelf:'center'}}>Frequently Asked Questions{' >'}</Text>
            </TouchableOpacity>
        </View>
    );
};
