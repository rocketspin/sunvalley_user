import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Sizes, Fonts, screenWidth } from '../../../constants/styles'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router';

const optionsList = [
    {
        option: 'Members',
        image: require('../../../assets/images/options/members.png'),
        navigateTo: 'members/membersScreen'
    },
    {
        option: 'Visitors',
        image: require('../../../assets/images/options/visitors.png'),
        navigateTo: 'visitors/visitorsScreen'
    },
    {
        option: 'Notice Board',
        image: require('../../../assets/images/options/noticeBoard.png'),
        navigateTo: 'noticeboard/noticeboardScreen'
    },
    {
        option: 'Payment',
        image: require('../../../assets/images/options/payment.png'),
        navigateTo: 'payments/paymentsScreen'
    },
    {
        option: 'Events',
        image: require('../../../assets/images/options/events.png'),
        navigateTo: 'events/eventsScreen'
    },
    {
        option: 'Book Amenities',
        image: require('../../../assets/images/options/amenity.png'),
        navigateTo: 'bookedAmenity/bookedAmenityScreen'
    },
    {
        option: 'Help Desk',
        image: require('../../../assets/images/options/help.png'),
        navigateTo: 'helpDesk/helpDeskScreen'
    },
    {
        option: 'Security',
        image: require('../../../assets/images/options/security.png'),
        navigateTo:'security/securityScreen'
    },
];

const HomeScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            {header()}
            {optionsInfo()}
        </View>
    )

    function optionsInfo() {
        const renderItem = ({ item }) => (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { item.navigateTo && navigation.push(item.navigateTo) }}
                style={styles.optionBox}
            >
                <Image
                    source={require('../../../assets/images/authBg.png')}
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
            <FlatList
                data={optionsList}
                renderItem={renderItem}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: Sizes.fixPadding, paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }

    function header() {
        return (
            <View style={styles.headerWrapper}>
                <Image
                    source={require('../../../assets/images/users/user1.png')}
                    style={styles.userImageStyle}
                />
                <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding + 5.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.whiteColor16Bold }}>
                        Hi Jacson Jerry
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.whiteColor14SemiBold, opacity: 0.7, marginTop: Sizes.fixPadding - 7.0 }}>
                        B-403
                    </Text>
                </View>
                <MaterialIcons
                    name='notifications'
                    color={Colors.whiteColor}
                    size={24}
                    onPress={() => { navigation.push('notifications/notificationsScreen') }}
                />
            </View>
        )
    }
}

export default HomeScreen

const styles = StyleSheet.create({
    userImageStyle: {
        width: 42.0,
        height: 42.0,
        borderRadius: 21.0,
        borderColor: Colors.whiteColor,
        borderWidth: 2.0,
    },
    headerWrapper: {
        backgroundColor: Colors.primaryColor,
        borderBottomLeftRadius: Sizes.fixPadding * 2.0,
        borderBottomRightRadius: Sizes.fixPadding * 2.0,
        ...CommonStyles.rowAlignCenter,
        padding: Sizes.fixPadding * 2.0
    },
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