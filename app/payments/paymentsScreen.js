import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'

const paymentsList = [
    {
        title: 'Security Deposit',
        dateAndTime: '16 Dec, 01:20 PM',
        amount: '$20.00',
        status: 'paid',
    },
    {
        title: 'Society Welfare fund',
        dateAndTime: '26 Dec, 01:20 PM',
        amount: '$10.00',
        status: 'failed',
    },
    {
        title: 'Maintenance of Jan-2025',
        dateAndTime: '26 Dec, 01:20 PM',
        amount: '$25.00',
        status: 'pending',
    },
    {
        title: 'Maintenance Charge',
        dateAndTime: '26 Dec, 01:20 PM',
        amount: '$20.00',
        status: 'pending',
    },
    {
        title: 'Security Deposit',
        dateAndTime: '16 Dec, 01:20 PM',
        amount: '$30.00',
        status: 'paid',
    },
];

const PaymentsScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Payments'} />
                {paymentsInfo()}
            </View>
        </View>
    )

    function paymentsInfo() {
        const renderItem = ({ item }) => (
            <View style={styles.paymnetInfoCard}>
                <View style={{ margin: Sizes.fixPadding + 5.0, ...CommonStyles.rowAlignCenter }}>
                    <View style={{ flex: 1, marginRight: Sizes.fixPadding }}>
                        <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                            {item.title}
                        </Text>
                        <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                            {item.status == 'paid' ? 'Paid on - ' : 'Due date - '}{item.dateAndTime}
                        </Text>
                    </View>
                    <Text style={{ ...Fonts.primaryColor16Bold, alignSelf: 'flex-start' }}>
                        {item.amount}
                    </Text>
                </View>
                <View style={{ ...CommonStyles.rowAlignCenter, marginTop: Sizes.fixPadding - 5.0, justifyContent: 'space-between' }}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { item.status == 'paid' ? navigation.push('paymentSuccessReceipt/paymentSuccessReceiptScreen') : navigation.push('paymentMethods/paymentMethodsScreen') }}
                        style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding + 5.0 }}
                    >
                        {item.status == 'paid'
                            ?
                            <MaterialIcons
                                name={'receipt'}
                                color={Colors.primaryColor}
                                size={20}
                            />
                            :
                            <Image
                                source={require('../../assets/images/icons/creditCard.png')}
                                style={{ width: 20.0, height: 20.0, resizeMode: 'contain' }}
                            />
                        }
                        <Text numberOfLines={1} style={{ ...Fonts.primaryColor14SemiBold, marginLeft: Sizes.fixPadding - 5.0 }}>
                            {item.status == 'paid' ? 'Receipt' : 'Pay Now'}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { item.status == 'paid' ? navigation.push('paymentSuccessReceipt/paymentSuccessReceiptScreen') : navigation.push('paymentMethods/paymentMethodsScreen') }}
                        style={{
                            ...styles.statusBox,
                            backgroundColor: item.status == 'paid' ? 'rgba(39, 174, 96, 0.8)' : item.status == 'failed' ? 'rgba(229, 87, 74, 0.8)' : 'rgba(47, 128, 237, 0.8)'
                        }}
                    >
                        <Text style={{ ...Fonts.whiteColor16Bold, padding: Sizes.fixPadding }}>
                            {item.status == 'paid' ? 'PAID' : item.status == 'failed' ? 'FAILED' : 'PENDING'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
        return (
            <FlatList
                data={paymentsList}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }
}

export default PaymentsScreen

const styles = StyleSheet.create({
    statusBox: {
        width: 122.0,
        ...CommonStyles.center,
        borderTopLeftRadius: Sizes.fixPadding,
        borderBottomRightRadius: Sizes.fixPadding,
    },
    paymnetInfoCard: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    }
})