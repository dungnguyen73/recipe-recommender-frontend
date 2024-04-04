import { Text, StyleSheet, View, FlatList, useWindowDimensions } from 'react-native';
import React, { useRef, useState } from 'react';
// import { Onboarding_1, Onboarding_2 } from "./index";
import { Onboarding_1 } from "./Onboarding_1";
import { Onboarding_2 } from "./Onboarding_2";
import { Onboarding_3 } from "./Onboarding_3";
import { NativeStackScreenProps} from "@react-navigation/native-stack";
import { RootScreens } from "..";
import { RootStackParamList } from "@/Navigation";
// import { Onboarding_0 } from '../Onboarding_0';
import { Button } from 'native-base';

type Onboarding_ListScreenNavigatorProps = NativeStackScreenProps<
  RootStackParamList,
  RootScreens.ONBOARDING_LIST
>;

type ItemData = {
    id: string;
    component: ({buttonClick, navigation}: Item_props) => React.JSX.Element;
}

const Slides: ItemData[] = [
    {
        id: "0",
        component: Onboarding_1
    },
    {
        id: "1",
        component: Onboarding_2
    },
    {
        id: "2",
        component: Onboarding_3
    },
];

type OnboardingItem_props = {
    item: ItemData;
    buttonClick: any;
    navigation: any;
}

export type Item_props = {
    buttonClick: any;
    navigation: any;
}

const Onboarding_Container = ({item, buttonClick, navigation}: OnboardingItem_props) => {
    return item.component({buttonClick, navigation})
}

export const Onboarding_list = ({navigation,}: Onboarding_ListScreenNavigatorProps) => {
    const {height, width} = useWindowDimensions();

    const [ScollX, setScrollX] = useState(0);

    const this_list = useRef<FlatList>(null);

    // console.log(`ScollX bf: ${ScollX}`);

    const ScollToNext = () => {
        if (ScollX < 2) {
            this_list.current?.scrollToIndex({index: ScollX + 1});
            setScrollX(prev => prev + 1);
        }
        // console.log(`ScollX af: ${ScollX}`);
    }

    const SreensNavigation = () => {
        navigation.navigate(RootScreens.ONBOARDING_0);
    }

    return (
      <View>
        <FlatList ref={this_list}
        data={Slides}
        renderItem={({item}) => 
        <View style={[styles.onboardingItem_view, {height: height}, {width: width}]}>
            <Onboarding_Container item={item} buttonClick={ScollToNext} navigation={SreensNavigation}></Onboarding_Container>
            {/* {console.log(this_list)} */}
        </View>}
        keyExtractor={item => item.id}
        horizontal = {true}
        scrollEnabled = {false}
        pagingEnabled = {true}
        bounces = {false}
        >
        </FlatList>
        {/* <Button onPress={() => {this_list.current?.scrollToEnd()}}>To the End</Button> */}
      </View>
    )
};

const styles = StyleSheet.create({
    onboardingItem_view: {
        flex: 1,
    }
})