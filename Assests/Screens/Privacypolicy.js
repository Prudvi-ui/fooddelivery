import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Card, MD2Colors } from 'react-native-paper';

export default function PrivacyPolicy({ navigation }) {
  return (
    <View style={{ backgroundColor: MD2Colors.grey200, flex: 1, alignItems: 'center' }}>
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <Card style={{ padding: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>Privacy Policy</Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            1. Introduction
            {'\n'}We at [Your Company Name] ("we", "our", or "us") are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and protect your personal information when you use the [App Name] mobile application ("App").
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            2. Information We Collect
            {'\n'}We may collect the following types of personal information when you use the App:
            {'\n'}- Personal details such as your name, email address, and contact information.
            {'\n'}- Device and usage information such as IP address, browser type, device type, and location data.
            {'\n'}- Payment details if you make any transactions through the App.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            3. How We Use Your Information
            {'\n'}We may use the information we collect for the following purposes:
            {'\n'}- To provide and improve the services and features of the App.
            {'\n'}- To communicate with you, including sending updates, promotional content, or customer service communications.
            {'\n'}- To process payments and deliver products or services requested through the App.
            {'\n'}- To ensure the security and integrity of the App.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            4. How We Share Your Information
            {'\n'}We may share your personal information with third parties only in the following situations:
            {'\n'}- With trusted partners who help us operate the App, process payments, or deliver services on our behalf.
            {'\n'}- To comply with legal obligations, such as responding to a subpoena or court order.
            {'\n'}- If we believe your actions on the App violate any applicable laws, or to protect the rights, property, and safety of [Your Company Name] or others.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            5. Data Security
            {'\n'}We implement reasonable security measures to protect your personal information. However, no method of transmitting data over the internet or storing data is 100% secure, so we cannot guarantee its absolute security.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            6. Your Rights
            {'\n'}You have the right to:
            {'\n'}- Access and update your personal information.
            {'\n'}- Request the deletion of your personal information.
            {'\n'}- Object to the processing of your data or restrict how we use it.
            {'\n'}- Withdraw your consent at any time, where applicable.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            7. Children's Privacy
            {'\n'}The App is not intended for use by children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            8. Changes to This Privacy Policy
            {'\n'}We may update this Privacy Policy from time to time. Any changes will be posted on this page, and the "Last Updated" date will be revised accordingly. Your continued use of the App after any changes to this Privacy Policy signifies your acceptance of the updated policy.
          </Text>
          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            9. Contact Us
            {'\n'}If you have any questions or concerns about this Privacy Policy or our practices, please contact us at:
            {'\n'}Email: [Your Email Address]
            {'\n'}Address: [Your Company Address]
          </Text>
        </Card>
      </ScrollView>
          <TouchableOpacity style={{backgroundColor: 'lightgrey',borderRadius: 15,padding: 15,marginTop: 20,margin:25,width:350}} onPress={() => navigation.goBack()}>
            <Text style={{ textAlign: 'center', color: MD2Colors.grey600, fontWeight: 'bold', fontSize: 18 }}>Back</Text>
          </TouchableOpacity>
    </View>
  );
}
