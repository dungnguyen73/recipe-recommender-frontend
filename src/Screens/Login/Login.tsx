import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useDispatch } from 'react-redux';
import { login } from "@/Store/reducers";
import { ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { RootScreens } from "..";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import Poppins_SemiBold from "assets/Fonts/Poppins/Poppins-SemiBold.ttf";
import Poppins_Regular from "assets/Fonts/Poppins/Poppins-Regular.ttf";
import { useFonts } from "expo-font";
import Toast from 'react-native-toast-message';
import { i18n, LocalizationKey } from "@/Localization";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const Login = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string | null>(null);

  const { userData, isLoading, isSuccess, isError } = useSelector((state: any) => state.auth);
  const navigation = useNavigation();
  const dispatch: ThunkDispatch<{}, {}, AnyAction> = useDispatch();

  useEffect(() => {
    (async () => {
      try {
        const storedEmail = await AsyncStorage.getItem('previous_login_email');
        setEmail(storedEmail ?? ''); 
      } catch (error) {
        console.error('Error retrieving email:', error);
        setEmail('');
      }
    })();
  }, []);

  const showToast = (type1: string, text1: string, text2: string) => {
    Toast.show({
      type: type1,
      text1: text1,
      text2: text2
    });
  }

  const handleLogin = async () => {
    if (email && password) {
      const params = {
        email,
        password,
      };
      dispatch(login(params));
      await AsyncStorage.setItem('previous_login_email', email || '');
    } else {
      showToast('error', 'Failed', 'Vui lòng điền đầy đủ thông tin');
    }
  };

  useEffect(() => {
    if (isSuccess) {
      if(!userData?.user?.isSurveyed) {
        navigation.navigate(RootScreens.SURVEY as never);
      }
      else {
        navigation.navigate(RootScreens.HOME as never);
      }
    }
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      showToast('error', 'Failed', userData?.message || 'Login Failed');
    }
  }, [isError]);

  const [fontsLoaded] = useFonts({
    "Poppins_Regular": Poppins_Regular,
    "Poppins-SemiBold": Poppins_SemiBold,
  });

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <Text style={styles.title}>{i18n.t(LocalizationKey.SIGN_IN)}</Text>
        <TextInput 
          style={styles.input}
          value={email || ""}
          placeholder="Email"
          onChangeText={text => setEmail(text)}
        />
        <TextInput 
          style={styles.input} 
          value={password || ""}
          placeholder="Password"
          onChangeText={text => setPassword(text)}
          secureTextEntry 
        />
        <Text style={{marginBottom: 30, textAlign: "right"}} >{i18n.t(LocalizationKey.FORGOT_PASS)}</Text>
        <TouchableOpacity onPress={handleLogin} style={{ backgroundColor: 'black', alignItems: 'center', justifyContent: 'center', height: 50 }}>
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: '#fff' }}>{i18n.t(LocalizationKey.SIGN_IN)}</Text>
          )}
        </TouchableOpacity>
        <View style={{flexDirection: 'row', marginTop: 20}}>
            <Text>{i18n.t(LocalizationKey.NO_ACCOUNT)} </Text>
            <TouchableOpacity onPress={() => {navigation.navigate(RootScreens.REGISTER as never)}}>
                <Text style={styles.link}>{i18n.t(LocalizationKey.SIGN_UP)}</Text>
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
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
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