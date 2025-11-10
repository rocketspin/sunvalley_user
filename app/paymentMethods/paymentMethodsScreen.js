import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'

const paymentMethods = [
    {
        id: '1',
        icon: require('../../assets/images/paymnet/credit.png'),
        method: 'Credit Card',
    },
    {
        id: '2',
        icon: require('../../assets/images/paymnet/debit.png'),
        method: 'Debit Card',
    },
    {
        id: '3',
        icon: require('../../assets/images/paymnet/paypal.png'),
        method: 'Paypal',
    },
    {
        id: '4',
        icon: require('../../assets/images/paymnet/visa.png'),
        method: 'Visa',
    },
    {
        id: '5',
        icon: require('../../assets/images/paymnet/banking.png'),
        method: 'Online Banking',
    },
];

const PaymentMethodsScreen = () => {

    const navigation = useNavigation();

    const [selectedMethodIndex, setSelectedMethodIndex] = useState(0);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Payment Methods'} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    {paymentInfo()}
                    {paymentMethodsInfo()}
                </ScrollView>
            </View>
            {confirmButton()}
        </View>
    )

    function confirmButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.push('creditCard/creditCardScreen') }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Confirm
                </Text>
            </TouchableOpacity>
        )
    }

    function paymentMethodsInfo() {
        return (
            <View>
                {
                    paymentMethods.map((item, index) => (
                        <TouchableOpacity
                            key={`${index}`}
                            activeOpacity={0.9}
                            onPress={() => { setSelectedMethodIndex(index) }}
                            style={styles.paymentMethodWrapper}
                        >
                            <Image
                                source={item.icon}
                                style={{ width: 40.0, height: 40.0, resizeMode: 'contain' }}
                            />
                            <Text numberOfLines={1} style={{ flex: 1, ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding + 5.0 }}>
                                {item.method}
                            </Text>
                            <View style={{ ...styles.radioButtonStyle, borderWidth: selectedMethodIndex == index ? 8.0 : 0 }} />
                        </TouchableOpacity>
                    ))
                }
            </View>
        )
    }

    function paymentInfo() {
        return (
            <View style={styles.paymentInfoWrapper}>
                <View style={{ flex: 1, marginRight: Sizes.fixPadding }}>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        Maintenance of  Jan-2025
                    </Text>
                    <Text style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                        Due date - 26 Dec, 01:20 PM
                    </Text>
                </View>
                <Text style={{ ...Fonts.primaryColor16Bold, alignSelf: 'flex-start' }}>
                    $25.00
                </Text>
            </View>
        )
    }
}

export default PaymentMethodsScreen;

const styles = StyleSheet.create({
    paymentInfoWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        ...CommonStyles.rowAlignCenter,
        padding: Sizes.fixPadding + 5.0,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginVertical: Sizes.fixPadding * 2.5
    },
    paymentMethodWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        ...CommonStyles.rowAlignCenter,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5,
        padding: Sizes.fixPadding + 5.0
    },
    radioButtonStyle: {
        width: 26.0,
        height: 26.0,
        borderRadius: 13.0,
        shadowColor: Colors.blackColor,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.15,
        elevation: 1.95,
        borderColor: Colors.lightWhiteColor,
        backgroundColor: Colors.whiteColor,
        borderColor: Colors.primaryColor,
    }
})