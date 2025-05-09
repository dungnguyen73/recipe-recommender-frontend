import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { useDispatch } from 'react-redux';
import { register } from "@/Store/reducers";
import { ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { RootScreens } from "..";
import Toast from 'react-native-toast-message';
import { i18n, LocalizationKey } from "@/Localization";


export const Register = () => {
  const [name, setName] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState<string | null>(null);

  const { userData, isLoading, isSuccess } = useSelector((state: any) => state.auth);
  const dispatch: ThunkDispatch<{}, {}, AnyAction> = useDispatch();
  const navigation = useNavigation();

  const showToast = (type1: string, text1: string, text2: string) => {
    Toast.show({
      type: type1,
      text1: text1,
      text2: text2
    });
  }

  const handleRegister = () => {
    if (name && email && password) {
      const params = {
        name, 
        email,
        password,
      };
      dispatch(register(params));
    }
    else {
      showToast('error', 'Thất bại', 'Vui lòng điền đầy đủ thông tin');     
    }
  };

  useEffect(() => {
    if (isSuccess) {
      navigation.navigate(RootScreens.SURVEY as never);
      setName(null);
      setEmail(null);
      setPassword(null);
    }
  }, [isSuccess]);

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <Text style={styles.title}>{i18n.t(LocalizationKey.SIGN_UP)}</Text>
        <TextInput 
          style={styles.input}
          value={name || ""}
          placeholder="Enter name"
          onChangeText={text => setName(text)}
        />
        <TextInput 
          style={styles.input}
          value={email || ""}
          placeholder="Enter email"
          onChangeText={text => setEmail(text)}
        />
        <TextInput 
          style={styles.input} 
          value={password || ""}
          placeholder="Enter password"
          onChangeText={text => setPassword(text)}
          secureTextEntry 
        />
        <TouchableOpacity onPress={handleRegister} style={{ backgroundColor: 'black', alignItems: 'center', justifyContent: 'center', height: 50 }}>
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: '#fff' }}>{i18n.t(LocalizationKey.SIGN_UP)}</Text>
          )}
        </TouchableOpacity>
        <View style={{flexDirection: 'row', marginTop: 20}}>
            <Text>{i18n.t(LocalizationKey.ACCOUNT)} </Text>
            <TouchableOpacity onPress={() => {navigation.navigate(RootScreens.LOGIN as never)}}>
                <Text style={styles.link}>{i18n.t(LocalizationKey.SIGN_IN)}</Text>
            </TouchableOpacity>
        </View>
      </View>
      <Toast />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrapper: {
    width: '80%',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Poppins-SemiBold',
  },
  input: {
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 5,
    padding: 10,
  },
  link: {
    fontFamily: 'Poppins-SemiBold',
    textDecorationLine: 'underline',   
  },
});