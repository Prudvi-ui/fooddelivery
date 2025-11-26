import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { IconButton, MD2Colors, TextInput } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Editprofile({ navigation }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [originalName, setOriginalName] = useState('');
  const [originalEmail, setOriginalEmail] = useState('');
  const [originalPhone, setOriginalPhone] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      const storedName = await AsyncStorage.getItem('user_name');
      const storedEmail = await AsyncStorage.getItem('user_email');
      const storedPhone = await AsyncStorage.getItem('user_phone');

      setName(storedName || '');
      setEmail(storedEmail || '');
      setPhone(storedPhone || '');

      setOriginalName(storedName || '');
      setOriginalEmail(storedEmail || '');
      setOriginalPhone(storedPhone || '');
    };
    loadData();
  }, []);

  const handleFocus = (field) => {
    switch (field) {
      case 'name':
        setIsEditingName(true);
        setTimeout(() => nameRef.current?.focus(), 100);
        break;
      case 'email':
        setIsEditingEmail(true);
        setTimeout(() => emailRef.current?.focus(), 100);
        break;
      case 'phone':
        setIsEditingPhone(true);
        setTimeout(() => phoneRef.current?.focus(), 100);
        break;
    }
  };

  const handleUpdate = async (field) => {
    try {
      switch (field) {
        case 'name':
          await AsyncStorage.setItem('user_name', name);
          setOriginalName(name);
          setIsEditingName(false);
          break;
        case 'email':
          await AsyncStorage.setItem('user_email', email);
          setOriginalEmail(email);
          setIsEditingEmail(false);
          break;
        case 'phone':
          await AsyncStorage.setItem('user_phone', phone);
          setOriginalPhone(phone);
          setIsEditingPhone(false);
          break;
      }
    } catch (error) {
      console.error('Failed to save:', error.message);
    }
  };

  const handleCancel = (field) => {
    switch (field) {
      case 'name':
        setName(originalName);
        setIsEditingName(false);
        break;
      case 'email':
        setEmail(originalEmail);
        setIsEditingEmail(false);
        break;
      case 'phone':
        setPhone(originalPhone);
        setIsEditingPhone(false);
        break;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: MD2Colors.grey100 }}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <View style={{ backgroundColor: MD2Colors.white, flexDirection: 'row', height: 90 }}>
          <IconButton icon="arrow-left" size={30} iconColor={MD2Colors.grey600} style={{ marginTop: 35 }} />
          <Text style={{ fontSize: 18, fontWeight: '500', marginTop: 43 }}>EDIT ACCOUNT</Text>
        </View>
      </TouchableOpacity>

      {/* Name Field */}
      <Field
        label="NAME"
        refProp={nameRef}
        value={name}
        onChangeText={setName}
        editable={isEditingName}
        onEdit={() => handleFocus('name')}
        onSave={() => handleUpdate('name')}
        onCancel={() => handleCancel('name')}
        isEditing={isEditingName}
        hasChanged={name !== originalName}
      />

      {/* Email Field */}
      <Field
        label="EMAIL ADDRESS"
        refProp={emailRef}
        value={email}
        onChangeText={setEmail}
        editable={isEditingEmail}
        onEdit={() => handleFocus('email')}
        onSave={() => handleUpdate('email')}
        onCancel={() => handleCancel('email')}
        isEditing={isEditingEmail}
        hasChanged={email !== originalEmail}
        keyboardType="email-address"
      />

      {/* Phone Field */}
      <Field
        label="PHONE NUMBER"
        refProp={phoneRef}
        value={phone}
        onChangeText={setPhone}
        editable={isEditingPhone}
        onEdit={() => handleFocus('phone')}
        onSave={() => handleUpdate('phone')}
        onCancel={() => handleCancel('phone')}
        isEditing={isEditingPhone}
        hasChanged={phone !== originalPhone}
        keyboardType="phone-pad"
        left={<TextInput.Affix text="+91" />}
      />
    </View>
  );
}

// 👇 Reusable Field Component
function Field({
  label,
  refProp,
  value,
  onChangeText,
  editable,
  onEdit,
  onSave,
  onCancel,
  isEditing,
  hasChanged,
  keyboardType,
  left,
}) {
  return (
    <View style={{ marginHorizontal: 15, marginTop: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 14, color: '#666' }}>{label}</Text>
        {!isEditing && (
          <TouchableOpacity onPress={onEdit}>
            <IconButton icon="pencil-outline" size={20} iconColor="#FFA500" />
          </TouchableOpacity>
        )}
      </View>

      <TextInput
        ref={refProp}
        mode="outlined"
        value={value}
        onChangeText={onChangeText}
        editable={isEditing}
        keyboardType={keyboardType}
        left={left}
        style={{ backgroundColor: '#fff' }}
        textColor="#000"
        outlineColor="#808080"
        activeOutlineColor="#FFA500"
      />

      {isEditing && (
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 }}>
          <TouchableOpacity
            onPress={onSave}
            disabled={!hasChanged}
            style={{
              backgroundColor: hasChanged ? '#FFA500' : '#999',
              paddingVertical: 8,
              paddingHorizontal: 16,
              borderRadius: 5,
              marginRight: 10,
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '600' }}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onCancel}
            style={{
              backgroundColor: '#ccc',
              paddingVertical: 8,
              paddingHorizontal: 16,
              borderRadius: 5,
            }}
          >
            <Text style={{ color: '#000' }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

