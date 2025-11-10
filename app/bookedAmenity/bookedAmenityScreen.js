import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Sizes, Fonts } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'

const amenityList = [
    {
        amenity: 'Community Hall',
        confirmOrBookedBy: 'Perry Piterson',
        bookingDate: '16 Dec 2024 - 25 Dec 2024',
        bookingTime: '01:20 PM - 1:20 PM',
        amount: '$60.00',
        status: 'confirm',
        paymentMethod: 'Debit Card',
    },
    {
        amenity: 'Club House',
        confirmOrBookedBy: 'Crystal Diesoja',
        bookingDate: '12 Dec 2024 - 15 Dec 2024',
        bookingTime: '01:20 PM - 1:20 PM',
        amount: '$40.00',
        status: 'pending',
    },
    {
        amenity: 'Indoor Theater',
        confirmOrBookedBy: 'John Ellie',
        bookingDate: '1 Jan 2025 - 5 Jan 2025',
        bookingTime: '12:30 PM - 12:30 PM',
        amount: '$30.00',
        status: 'confirm',
        paymentMethod: 'Debit Card',
    },
];

const BookAmenityScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Booked Amenities'} />
                {amenityInfo()}
            </View>
            {bookAmenityButton()}
        </View>
    )

    function bookAmenityButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.push('selectAmenity/selectAmenityScreen') }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Book Amenity
                </Text>
            </TouchableOpacity>
        )
    }

    function amenityInfo() {
        const renderItem = ({ item }) => (
            <View style={styles.amenityWrapper}>
                <View style={{ marginHorizontal: Sizes.fixPadding + 5.0, marginTop: Sizes.fixPadding + 5.0 }}>
                    <View style={{ ...CommonStyles.rowAlignCenter }}>
                        <Text numberOfLines={1} style={{ marginRight: Sizes.fixPadding, flex: 1, ...Fonts.blackColor16Medium }}>
                            {item.amenity}
                        </Text>
                        <Text style={{ ...Fonts.primaryColor16Bold }}>
                            {item.amount}
                        </Text>
                    </View>
                </View>

                <View style={{ marginHorizontal: Sizes.fixPadding + 5.0, marginVertical: Sizes.fixPadding }}>
                    <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium }}>
                        {item.status == 'confirm' ? 'Confirmed By' : 'Booked By'} : {item.confirmOrBookedBy}
                    </Text>
                    <Text numberOfLines={1} style={{ marginVertical: Sizes.fixPadding - 5.0, ...Fonts.grayColor14Medium }}>
                        Booking Date : {item.bookingDate}
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium }}>
                        Booking Time : {item.bookingTime}
                    </Text>
                </View>

                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <Text numberOfLines={1} style={{ flex: 1, ...Fonts.greenColor14SemiBold, marginHorizontal: Sizes.fixPadding + 5.0 }}>
                        {item.paymentMethod ? `Paid Via ${item.paymentMethod}` : 'No Payment'}
                    </Text>
                    <View
                        style={{
                            backgroundColor: item.status == 'confirm' ? 'rgba(39, 174, 96, 0.8)' : 'rgba(47, 128, 237, 0.8)',
                            ...styles.statusBox,
                        }}
                    >
                        <Text numberOfLines={1} style={{ ...Fonts.whiteColor16Bold }}>
                            {item.status == 'confirm' ? 'CONFIRM' : 'PENDING'}
                        </Text>
                    </View>
                </View>
            </View>
        )
        return (
            <FlatList
                data={amenityList}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }
}

export default BookAmenityScreen

const styles = StyleSheet.create({
    statusBox: {
        width: 122.0,
        padding: Sizes.fixPadding,
        borderBottomRightRadius: Sizes.fixPadding,
        borderTopLeftRadius: Sizes.fixPadding,
        ...CommonStyles.center,
    },
    amenityWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    }
})