import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native'
import React from 'react'
import { Colors, Fonts, Sizes, CommonStyles, screenWidth } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'

const securityOptionList = [
    {
        option: 'Fire Alert',
        image: require('../../assets/images/options/fire.png'),
    },
    {
        option: 'Stuck in Lift',
        image: require('../../assets/images/options/lift.png'),
    },
    {
        option: 'Animal Threat',
        image: require('../../assets/images/options/animal.png'),
    },
    {
        option: 'Visitor Threat',
        image: require('../../assets/images/options/hacker.png'),
    },
];

const SecurityScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Security'} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    {sendMessageInfo()}
                    {securityAlertInfo()}
                </ScrollView>
            </View>
        </View>
    )

    function securityAlertInfo() {
        const renderItem = ({ item }) => (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { }}
                style={styles.optionBox}
            >
                <Image
                    source={require('../../assets/images/authBg.png')}
                    style={styles.optionBgImage}
                />
                <View style={styles.optionBoxOverlay}>
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16SemiBold, margin: Sizes.fixPadding + 5.0 }}>
                        {item.option}
                    </Text>
                    <Image
                        source={item.image}
                        style={{ width: screenWidth / 5.0, height: screenWidth / 5.0, }}
                    />
                </View>
            </TouchableOpacity>
        )
        return (
            <View style={{}}>
                <Text style={{ ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding * 2.0, }}>
                    Security Alert
                </Text>
                <FlatList
                    data={securityOptionList}
                    renderItem={renderItem}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                    contentContainerStyle={{ paddingHorizontal: Sizes.fixPadding, paddingTop: Sizes.fixPadding + 5.0 }}
                />
            </View>
        )
    }

    function sendMessageInfo() {
        return (
            <View style={{ marginTop: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding * 2.0, marginBottom: Sizes.fixPadding + 5.0 }}>
                    Send Message
                </Text>
                <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding }}>
                    {optionShort({ optionimage: require('../../assets/images/options/admin.png'), option: 'Admin', onPress: () => { navigation.push('message/messageScreen') } })}
                    {optionShort({ optionimage: require('../../assets/images/options/security.png'), option: 'Security', onPress: () => { navigation.push('message/messageScreen') } })}
                </View>
            </View>
        )
    }

    function optionShort({ optionimage, option, onPress }) {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={onPress}
                style={styles.optionBox}
            >
                <Image
                    source={require('../../assets/images/authBg.png')}
                    style={styles.optionBgImage}
                />
                <View style={styles.optionBoxOverlay}>
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16SemiBold, margin: Sizes.fixPadding + 5.0 }}>
                        {option}
                    </Text>
                    <Image
                        source={optionimage}
                        style={{ width: screenWidth / 5.0, height: screenWidth / 5.0, }}
                    />
                </View>
            </TouchableOpacity>
        )
    }
}

export default SecurityScreen

const styles = StyleSheet.create({
    optionBoxOverlay: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: Sizes.fixPadding,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    optionBgImage: {
        width: '100%',
        height: 140.0,
        opacity: 0.1,
        borderRadius: Sizes.fixPadding
    },
    optionBox: {
        flex: 1,
        backgroundColor: Colors.whiteColor,
        marginHorizontal: Sizes.fixPadding,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        marginBottom: Sizes.fixPadding * 2.5,
        maxWidth: screenWidth / 2.34
    }
})