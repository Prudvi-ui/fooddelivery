import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Card, MD2Colors } from 'react-native-paper';

export default function Conditionsredeem({ navigation }) {
  return (
    <View style={{ backgroundColor: MD2Colors.grey200, flex: 1, alignItems: 'center' }}>
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <Card style={{ padding: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>Terms and Conditions</Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            1. Acceptance of Terms
            {'\n'}By accessing or using the [App Name] mobile application ("App"), developed by MABERU CREATIONS ("we", "us", or "our"), you agree to comply with and be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, do not access or use the App.
            {'\n\n'}The Terms form a legally binding agreement between you and us. You must read them carefully before using the App, as any violation of these Terms may result in restricted access or termination of your use of the App.
            {'\n\n'}You also acknowledge that you have the legal capacity to enter into this agreement and that you are not violating any other obligations or laws by using the App.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            2. Changes to Terms
            {'\n'}We reserve the right to update or modify these Terms at any time without prior notice. Any such changes will be posted on this page, and the "Last Updated" date will be revised accordingly. Your continued use of the App after any changes to the Terms signifies your acceptance of the updated Terms.
            {'\n\n'}It is your responsibility to regularly review the Terms for any updates. We may also notify you about any significant changes to the Terms via email or an in-app notification. However, your continued use of the App after the changes have been posted constitutes your acceptance of the new Terms.
            {'\n\n'}If you do not agree with the changes, you must stop using the App and uninstall it from your devices immediately.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            3. Use of the App
            {'\n'}You may use the App for personal, non-commercial purposes only. You agree to comply with all local laws, regulations, and policies when using the App.
            {'\n\n'}You must:
            {'\n'}- Provide accurate and complete information when using the App.
            {'\n'}- Not engage in any fraudulent, illegal, or harmful activity using the App.
            {'\n'}- Not use the App for any commercial purposes without our permission.
            {'\n\n'}You acknowledge that your use of the App is at your own discretion and risk, and you are responsible for any actions, losses, or damages caused by your use of the App.
            {'\n\n'}If you breach any of these obligations, we may suspend or permanently terminate your access to the App.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            4. Account Registration
            {'\n'}To use certain features of the App, you may need to create an account. You agree to:
            {'\n'}- Provide accurate and truthful information during the registration process.
            {'\n'}- Maintain the confidentiality of your account information.
            {'\n'}- Notify us immediately if you believe your account has been compromised.
            {'\n'}We are not responsible for any loss or damage resulting from your failure to protect your account information.
            {'\n\n'}If you lose your login details or suspect unauthorized access to your account, you must immediately inform us and reset your password. You also agree not to share your account information with any third parties.
            {'\n\n'}You are solely responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            5. Privacy
            {'\n'}By using the App, you agree to our Privacy Policy, which outlines how we collect, use, and protect your personal information.
            {'\n\n'}We respect your privacy and will never share your personal data with third parties without your consent unless required by law or in response to a legal request. We use encryption and other measures to protect your data, but no method of transmission over the internet is 100% secure.
            {'\n\n'}By using the App, you acknowledge that we may collect and store certain data about your usage patterns, preferences, and device information to improve the App and provide a better user experience.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            6. Intellectual Property
            {'\n'}The App, including its content, features, and functionality, is owned by [Your Company Name] and is protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or exploit the App's content without our express permission.
            {'\n\n'}You are granted a limited, non-exclusive, non-transferable license to access and use the App for personal, non-commercial use only. All rights not expressly granted are reserved by [Your Company Name].
            {'\n\n'}Any unauthorized use of the App's content, including reproducing or redistributing any materials, will constitute a violation of intellectual property laws.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            7. Prohibited Activities
            {'\n'}You may not:
            {'\n'}- Use the App in any way that violates any applicable laws or regulations.
            {'\n'}- Engage in any activity that could damage, disable, overburden, or impair the App.
            {'\n'}- Attempt to gain unauthorized access to the App or its systems.
            {'\n'}- Upload or transmit viruses, malware, or any harmful code through the App.
            {'\n\n'}Any violation of these terms could lead to your account being permanently suspended. We reserve the right to take legal action against users who engage in prohibited activities.
            {'\n\n'}You also agree not to engage in any data mining, scraping, or reverse engineering of the App or its services.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            8. Third-Party Links
            {'\n'}The App may contain links to third-party websites or services. We are not responsible for the content or practices of these third parties, and your interactions with them are at your own risk.
            {'\n\n'}We do not endorse any third-party services linked from the App, and we encourage users to review their privacy policies and terms of use before interacting with them.
            {'\n\n'}If you choose to access third-party links, you do so at your own discretion, and you are solely responsible for any damages that may arise from such interactions.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            9. Disclaimer of Warranties
            {'\n'}The App is provided "as is" without warranties of any kind, either express or implied. We do not warrant that the App will be error-free, secure, or available at all times. Your use of the App is at your own risk.
            {'\n\n'}We make no guarantees regarding the accuracy or reliability of the App's content and will not be responsible for any errors or omissions in the App. You agree to use the App at your own risk, and we shall not be held liable for any issues that may arise from its use.
            {'\n\n'}We also disclaim any warranty that the App will meet your expectations or requirements, as usage and functionality may vary based on device specifications.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            10. Limitation of Liability
            {'\n'}To the fullest extent permitted by law, we are not liable for any indirect, incidental, special, or consequential damages arising from your use of the App, even if we have been advised of the possibility of such damages.
            {'\n\n'}This includes damages related to data loss, business interruption, or loss of profits. You agree that we will not be held responsible for any claims, losses, or damages, including those caused by your misuse of the App or negligence.
            {'\n\n'}In any case, our total liability under these Terms shall be limited to the amount you paid, if any, for using the App during the six (6) months preceding the claim.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            11. Termination
            {'\n'}We may suspend or terminate your access to the App at our discretion, without notice, for any reason, including if we believe you have violated these Terms. Upon termination, you must immediately cease using the App.
            {'\n\n'}We also reserve the right to suspend your account temporarily while we investigate any potential violations. If termination occurs, your access to certain features and content may be restricted.
            {'\n\n'}Termination does not affect your obligation to pay any outstanding charges or fees incurred before the termination date.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            12. Indemnification
            {'\n'}You agree to indemnify and hold harmless [Your Company Name], its affiliates, employees, and partners from any claims, losses, or damages arising from your use of the App or your violation of these Terms.
            {'\n\n'}This includes any claims brought by third parties arising out of your actions, omissions, or misuse of the App. You agree to cooperate fully in the defense of any legal claims brought against us.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            13. Governing Law
            {'\n'}These Terms are governed by the laws of [Country/State], without regard to its conflict of laws principles. Any disputes arising under these Terms will be resolved in the courts of [Jurisdiction].
            {'\n\n'}By using the App, you consent to the exclusive jurisdiction of the courts in [Jurisdiction] for any legal matters related to these Terms and your use of the App.
            {'\n\n'}You agree that any dispute arising from these Terms will first be resolved through negotiation or mediation before resorting to formal legal proceedings.
          </Text>

          <Text style={{ fontSize: 15, textAlign: 'left', marginBottom: 10 }}>
            14. Contact Us
            {'\n'}If you have any questions about these Terms, please contact us at:
            {'\n'}Email: [Your Email Address]
            {'\n'}Address: [Your Company Address]
            {'\n\n'}We value your feedback and encourage you to reach out if you have any concerns or queries about these Terms.
          </Text>
        </Card>
      </ScrollView>
          <TouchableOpacity style={{backgroundColor: 'lightgrey', borderRadius: 15, padding: 15, marginTop: 15,width:350,margin:25}} onPress={() => navigation.goBack()}>
                <Text style={{ textAlign: 'center', color: MD2Colors.grey600, fontWeight: 'bold', fontSize: 18 }}>Back</Text>
          </TouchableOpacity>
    </View>
  )
};
