import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors, Sizes, Fonts, CommonStyles } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'

const PaymentSuccessReceiptScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Payments'} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    {paymentAmountInfo()}
                    {paymentDetailInfo()}
                    {downloadReceiptButton()}
                </ScrollView>
            </View>
            {backToHomeText()}
        </View>
    )

    function backToHomeText() {
        return (
            <Text
                onPress={() => { navigation.push('(tabs)') }}
                style={{ ...Fonts.primaryColor16Bold, alignSelf: 'center', margin: Sizes.fixPadding * 2.0 }}
            >
                Back To Home
            </Text>
        )
    }

    function downloadReceiptButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 3.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Download Receipt
                </Text>
            </TouchableOpacity>
        )
    }

    function paymentDetailInfo() {
        return (
            <View style={styles.paymentDetailInfoBox}>
                <View style={{ ...CommonStyles.rowAlignCenter, margin: Sizes.fixPadding * 2.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Maintenance
                    </Text>
                    <Text style={{ ...Fonts.greenColor16SemiBold }}>
                        Paid
                    </Text>
                </View>
                <View style={styles.divider} />
                <View style={{ ...CommonStyles.rowAlignCenter, margin: Sizes.fixPadding * 2.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Amount Paid
                    </Text>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        $20.00
                    </Text>
                </View>
                <View style={styles.divider} />
                <View style={{ ...CommonStyles.rowAlignCenter, margin: Sizes.fixPadding * 2.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Paid On
                    </Text>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        16 Dec, 01:20 PM
                    </Text>
                </View>
                <View style={styles.divider} />
                <View style={{ ...CommonStyles.rowAlignCenter, margin: Sizes.fixPadding * 2.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Paid Via
                    </Text>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        Credit card
                    </Text>
                </View>
                <View style={styles.divider} />
                <View style={{ ...CommonStyles.rowAlignCenter, margin: Sizes.fixPadding * 2.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Transaction Id
                    </Text>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        DU5245878458
                    </Text>
                </View>
            </View>
        )
    }

    function paymentAmountInfo() {
        return (
            <View style={{ ...CommonStyles.center, marginVertical: Sizes.fixPadding * 7.0, marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16SemiBold, lineHeight: 18.0, }}>
                    Payment Success
                </Text>
                <Text style={{ ...Fonts.primaryColor24Bold, marginTop: Sizes.fixPadding }}>
                    $20.00
                </Text>
                <Image
                    source={require('../../assets/images/dollar.png')}
                    style={{ ...styles.dollarImageStyle, right: -70.0, top: 5.0, }}
                />
                <Image
                    source={require('../../assets/images/dollar2.png')}
                    style={{ ...styles.dollarImageStyle, left: -70.0, top: -55.0 }}
                />
            </View>
        )
    }
}

export default PaymentSuccessReceiptScreen

const styles = StyleSheet.create({
    dollarImageStyle: {
        width: 108.0,
        height: 108.0,
        resizeMode: 'contain',
        position: 'absolute',
    },
    divider: {
        backgroundColor: Colors.lightWhiteColor,
        height: 2.0
    },
    paymentDetailInfoBox: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
    }
})