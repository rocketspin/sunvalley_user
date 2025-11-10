import { StyleSheet, Text, View, BackHandler, FlatList, Image, TouchableOpacity } from 'react-native';
import React, { useCallback, useState, createRef } from 'react';
import { Colors, Fonts, screenWidth, Sizes, CommonStyles } from '../../constants/styles';
import MyStatusBar from '../../components/myStatusBar';
import { useFocusEffect, useNavigation } from 'expo-router';
import { ExitToast } from '../../components/exitToast';

const onboardingScreenList = [
    {
        id: "1",
        onboardingImage: require("../../assets/images/onboarding/onboarding1.png"),
        onboardingTitle: "Easy to connect with all\nsociety member",
        onboardingDescription: "App make easy to connect with each other by social connecting and make easy to solve any problem",
    },
    {
        id: "2",
        onboardingImage: require("../../assets/images/onboarding/onboarding2.png"),
        onboardingTitle: "Get any type of home service\nto your door step",
        onboardingDescription: "App make easy to get any type of home service like carpet cleaning, floor cleaning, etc.. at your door step",
    },
    {
        id: "3",
        onboardingImage: require("../../assets/images/onboarding/onboarding3.png"),
        onboardingTitle: "Get notify about any type of\nevent in your society",
        onboardingDescription: "App make easy to book or manage any type of your event or function and easy to connect with all member",
    },
];

const OnboardingScreen = () => {

    const backAction = () => {
        backClickCount == 1 ? BackHandler.exitApp() : _spring();
        return true;
    };

    useFocusEffect(
        useCallback(() => {
            const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
            return () => {
                backHandler.remove();
            };
        }, [backAction])
    );

    function _spring() {
        setBackClickCount(1);
        setTimeout(() => {
            setBackClickCount(0);
        }, 1000);
    }

    const [backClickCount, setBackClickCount] = useState(0);
    const [currentScreen, setCurrentScreen] = useState(0);
    const navigation = useNavigation();
    const listRef = createRef();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                {onboardingBg()}
                {onboardingContent()}
                {currentScreen == 2 ? null : skipText()}
            </View>
            {backClickCount == 1 ? <ExitToast /> : null}
        </View>
    )

    function skipText() {
        return (
            <Text
                onPress={() => { navigation.push('auth/signinScreen') }}
                style={styles.skipTextStyle}
            >
                Skip
            </Text>
        )
    }

    function onboardingBg() {
        const scrollToIndex = ({ index }) => {
            listRef.current.scrollToIndex({ animated: true, index: index });
            setCurrentScreen(index);
        };
        return (
            <View style={{ flex: 1 }}>
                <Image
                    source={require('../../assets/images/onboardingBg.png')}
                    style={{ width: '100%', flex: 1, opacity: 0.05 }}
                />
                <View style={styles.onboardingBottomBox}>
                    <View style={{ ...CommonStyles.rowAlignCenter, justifyContent: 'space-between', marginBottom: Sizes.fixPadding * 5.0 }}>
                        <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding + 7.5 }}>
                            {
                                onboardingScreenList.map((item, index) => {
                                    return (
                                        <View
                                            key={`${item.id}`}
                                            style={{
                                                opacity: currentScreen == index ? 1 : 0.6,
                                                width: currentScreen == index ? 25.0 : 10.0,
                                                ...styles.indicatorStyle,
                                            }}
                                        />
                                    );
                                })
                            }
                        </View>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => {
                                currentScreen == 2
                                    ? navigation.push("auth/signinScreen")
                                    : scrollToIndex({ index: currentScreen + 1 });
                            }}
                            style={styles.nextAndSigninButton}
                        >
                            <Text style={{ ...Fonts.primaryColor20Bold }}>
                                {currentScreen == 2 ? 'Signin' : 'Next'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }

    function onScrollEnd(e) {
        let contentOffset = e.nativeEvent.contentOffset;
        let viewSize = e.nativeEvent.layoutMeasurement;
        let pageNum = Math.floor(contentOffset.x / viewSize.width);
        setCurrentScreen(pageNum);
    }

    function onboardingContent() {
        const renderItem = ({ item }) => {
            return (
                <View style={styles.onboardingContentWrapper}>
                    <View style={{ flex: 1, ...CommonStyles.center }}>
                        <Image
                            source={item.onboardingImage}
                            style={{ width: '100%', height: screenWidth / 1.9, resizeMode: "contain" }}
                        />
                    </View>
                    <View style={{ height: 350, paddingTop: Sizes.fixPadding * 5.5, paddingHorizontal: Sizes.fixPadding * 4.0 }}>
                        <Text numberOfLines={2} style={{ ...Fonts.whiteColor20Bold, textAlign: 'center' }}>
                            {item.onboardingTitle}
                        </Text>
                        <Text numberOfLines={3} style={styles.descriptionTextStyle}>
                            {item.onboardingDescription}
                        </Text>
                    </View>
                </View>
            );
        };
        return (
            <View style={styles.onboardingWrapper}>
                <FlatList
                    ref={listRef}
                    data={onboardingScreenList}
                    renderItem={renderItem}
                    horizontal
                    scrollEventThrottle={32}
                    pagingEnabled
                    onMomentumScrollEnd={onScrollEnd}
                    showsHorizontalScrollIndicator={false}
                />
            </View>
        )
    }

}

export default OnboardingScreen

const styles = StyleSheet.create({
    onboardingWrapper: {
        flex: 1,
        position: 'absolute',
        left: 0,
        righ: 0,
        top: 0,
        bottom: 0
    },
    onboardingContentWrapper: {
        flex: 1,
        width: screenWidth,
        height: "100%",
        overflow: "hidden",
        justifyContent: 'space-between',
    },
    indicatorStyle: {
        height: 10.0,
        borderRadius: Sizes.fixPadding - 5.0,
        backgroundColor: Colors.whiteColor,
        marginHorizontal: Sizes.fixPadding - 7.5
    },
    nextAndSigninButton: {
        backgroundColor: Colors.whiteColor,
        borderTopLeftRadius: Sizes.fixPadding * 4.0,
        borderBottomLeftRadius: Sizes.fixPadding * 4.0,
        width: 140.0,
        ...CommonStyles.center,
        padding: Sizes.fixPadding + 5.0,
        zIndex: 1,
    },
    descriptionTextStyle: {
        ...Fonts.whiteColor16Medium,
        opacity: 0.6,
        textAlign: 'center',
        marginTop: Sizes.fixPadding,
    },
    onboardingBottomBox: {
        height: 350,
        backgroundColor: Colors.primaryColor,
        borderTopLeftRadius: Sizes.fixPadding * 3.0,
        borderTopRightRadius: Sizes.fixPadding * 3.0,
        justifyContent: 'flex-end',
    },
    skipTextStyle: {
        ...Fonts.grayColor16SemiBold,
        position: 'absolute',
        top: 20.0,
        right: 20.0,
        zIndex: 1,
    }
})