import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { IconButton, MD2Colors,Divider, Card} from 'react-native-paper';

export default function Othergeneralissues({ navigation }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi, how can I help you?", sender: "bot" },
  ]);
  const [inputText, setInputText] = useState("");
  const getBotReply = (input) => {
    const text = input.toLowerCase();

    if (text.includes("hi") || text.includes("hello")) {
      return "Hello! Welcome!";
    } else if (text.includes("how")) {
      return "I'm a bot, but I'm here to help!";
    } else if (
      (text.includes("non food") || text.includes("non-food") || text.includes("issue"))
    ) {
      return "I will assist you with this. Please let me know the issue.";
    } else if (text.includes("bye")) {
      return "Goodbye! Have a great day!";
    } else if (text.includes("unable to find my coupon")) {
      return "You can find your coupon in the 'Offers' section in Account page on your app. You can also access it from your 'Cart' page while placing order";
    } else if (text.includes("unable to find the restaurant")) {
      return "You can find the restaurant in the 'Dineout' section in Account page on your app";
    }else if (text.includes("thanks")) {
      return "You're welcome! If you have any more questions, feel free to ask.";
    }
    else {
      return "Sorry, I didn't understand that.";
    }
  };
  const sendMessage = () => {
    if (inputText.trim() === "") return;

    const userMessage = {
      id: new Date().getTime(),
      text: inputText,
      sender: "user",
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    const userInput = inputText.toLowerCase();
    setInputText("");

    setTimeout(() => {
      const botResponse = getBotReply(userInput);
      const botMessage = {
        id: new Date().getTime() + 1,
        text: botResponse,
        sender: "bot",
      };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    }, 1000);
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.message,
        item.sender === "user" ? styles.userMessage : styles.botMessage,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          { color: item.sender === "user" ? "white" : "black" },
        ]}
      >
        {item.text}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={()=>navigation.goBack()}>
            <View style={{backgroundColor:MD2Colors.white,flexDirection:'row',height:90}}>
                <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{marginTop:35}}/>
                <Text style={{fontSize:18,fontWeight:'500',marginTop:43}}>Chat with Us</Text>
            </View>
        </TouchableOpacity>
      <FlatList
        data={messages}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={inputText}
          onChangeText={setInputText}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: MD2Colors.grey50,
    padding: 10,
  },
  message: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
    maxWidth: "80%",
    marginTop:15
  },
  userMessage: {
    backgroundColor: "purple",
    alignSelf: "flex-end",
  },
  botMessage: {
    backgroundColor: "lightgrey",
    alignSelf: "flex-start",
  },
  messageText: {
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "white",
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 10,
  },
  sendButton: {
    backgroundColor: "purple",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginLeft: 10,
  },
  sendText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
