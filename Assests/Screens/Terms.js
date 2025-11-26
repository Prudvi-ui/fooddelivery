import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Card, MD2Colors } from 'react-native-paper';

export default function Terms({ navigation }) {
  return (
    <View style={{ backgroundColor: MD2Colors.grey200, flex: 1, alignItems: 'center' }}>
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <Card style={{ padding: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>Terms and Conditions</Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            1. Acceptance of Terms
            {'\n'}By accessing or using the [App Name] mobile application ("App"), developed by MABERU CREATIONS ("we", "us", or "our"), you agree to comply with and be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, do not access or use the App.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            2. Changes to Terms
            {'\n'}We reserve the right to update or modify these Terms at any time without prior notice. Any such changes will be posted on this page, and the "Last Updated" date will be revised accordingly. Your continued use of the App after any changes to the Terms signifies your acceptance of the updated Terms.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            3. Use of the App
            {'\n'}You may use the App for personal, non-commercial purposes only. You agree to comply with all local laws, regulations, and policies when using the App.
            {'\n\n'}You must:
            {'\n'}- Provide accurate and complete information when using the App.
            {'\n'}- Not engage in any fraudulent, illegal, or harmful activity using the App.
            {'\n'}- Not use the App for any commercial purposes without our permission.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            4. Account Registration
            {'\n'}To use certain features of the App, you may need to create an account. You agree to:
            {'\n'}- Provide accurate and truthful information during the registration process.
            {'\n'}- Maintain the confidentiality of your account information.
            {'\n'}- Notify us immediately if you believe your account has been compromised.
            {'\n'}We are not responsible for any loss or damage resulting from your failure to protect your account information.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            5. Privacy
            {'\n'}By using the App, you agree to our Privacy Policy, which outlines how we collect, use, and protect your personal information.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            6. Intellectual Property
            {'\n'}The App, including its content, features, and functionality, is owned by [Your Company Name] and is protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or exploit the App's content without our express permission.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            7. Prohibited Activities
            {'\n'}You may not:
            {'\n'}- Use the App in any way that violates any applicable laws or regulations.
            {'\n'}- Engage in any activity that could damage, disable, overburden, or impair the App.
            {'\n'}- Attempt to gain unauthorized access to the App or its systems.
            {'\n'}- Upload or transmit viruses, malware, or any harmful code through the App.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            8. Third-Party Links
            {'\n'}The App may contain links to third-party websites or services. We are not responsible for the content or practices of these third parties, and your interactions with them are at your own risk.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            9. Disclaimer of Warranties
            {'\n'}The App is provided "as is" without warranties of any kind, either express or implied. We do not warrant that the App will be error-free, secure, or available at all times. Your use of the App is at your own risk.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            10. Limitation of Liability
            {'\n'}To the fullest extent permitted by law, we are not liable for any indirect, incidental, special, or consequential damages arising from your use of the App, even if we have been advised of the possibility of such damages.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            11. Termination
            {'\n'}We may suspend or terminate your access to the App at our discretion, without notice, for any reason, including if we believe you have violated these Terms. Upon termination, you must immediately cease using the App.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            12. Indemnification
            {'\n'}You agree to indemnify and hold harmless [Your Company Name], its affiliates, employees, and partners from any claims, losses, or damages arising from your use of the App or your violation of these Terms.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            13. Governing Law
            {'\n'}These Terms are governed by the laws of [Country/State], without regard to its conflict of laws principles. Any disputes arising under these Terms will be resolved in the courts of [Jurisdiction].
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            14. Contact Us
            {'\n'}If you have any questions about these Terms, please contact us at:
            {'\n'}Email: [Your Email Address]
            {'\n'}Address: [Your Company Address]
          </Text>
          </Card>
          </ScrollView>

          <TouchableOpacity
            style={{backgroundColor: 'lightgrey',borderRadius: 15,padding: 15,marginTop: 20,margin:25,width:350}}onPress={() => navigation.goBack()}>
            <Text style={{ textAlign: 'center', color: MD2Colors.grey600, fontWeight: 'bold', fontSize: 18 }}>Back</Text>
          </TouchableOpacity>
    </View>
  )
};
