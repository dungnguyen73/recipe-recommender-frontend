import { View, StyleSheet, Dimensions, Pressable,Text } from 'react-native'
import React from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import TabBarButton from './TabBarButton';
import Svg, { Path } from 'react-native-svg';
import { RootScreens } from '@/Screens';
import AntDesign from '@expo/vector-icons/AntDesign';

const { width } = Dimensions.get('window');
const Union = () => (
    <Svg width={width} height={90} viewBox="0 0 231 79" fill="none">
        <Path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M75.8565 21.2366C82.2136 21.2366 87.5194 16.6656 91.4206 11.6463C96.901 4.59498 105.868 0 116 0C126.132 0 135.099 4.59499 140.58 11.6463C144.481 16.6656 149.787 21.2366 156.144 21.2366H202.194C218.103 21.2366 231 34.1333 231 50.0421C231 66.0351 218.035 79 202.042 79H28.032C12.5504 79 0 66.4496 0 50.968C0 34.5478 13.3112 21.2366 29.7314 21.2366H75.8565Z"
            fill="black"
        />
    </Svg>
    
);

const TabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {

    const primaryColor = '#fff';
    const greyColor = '#737373';

    return (
        <View style={styles.tabBarContainer}>
            {/* SVG Background */}
            <Union />
            {/* Navigation Items */}
            <View style={styles.tabBar}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const label =
                        options.tabBarLabel !== undefined
                            ? options.tabBarLabel
                            : options.title !== undefined
                                ? options.title
                                : route.name;
                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name, route.params);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };
                    return (
                        <TabBarButton
                        key={route.name}
                        style={styles.tabBarItem}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        isFocused={isFocused}
                        routeName={route.name}
                        color={isFocused ? primaryColor : greyColor}
                        label={label}
                    />
                    )
                })}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    tabBarContainer: {
        position: 'absolute',
        bottom: "2%",
        left: 20,
        right: 20,
        height: 100, // Adjust as per your SVG's height
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderRadius: 25,
    },
    tabBar: {
        ...StyleSheet.absoluteFillObject, // Ensures the items sit above the background
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    tabBarItem: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
})



export default TabBar

