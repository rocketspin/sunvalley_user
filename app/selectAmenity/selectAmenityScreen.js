import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Sizes, Fonts } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'

const amenityList = [
    {
        amenity: 'Community Hall',
        amountPerDay: '$60.00',
        status: 'paid',
    },
    {
        amenity: 'Swimming Pool',
        amountPerDay: '$20.00',
        status: 'free',
    },
    {
        amenity: 'Club House',
        amountPerDay: '$40.00',
        status: 'paid',
    },
    {
        amenity: 'Tennis Room',
        amountPerDay: '$20.00',
        status: 'free',
    },
    {
        amenity: 'Indoor Theater',
        amountPerDay: '$10.00',
        status: 'paid',
    },
    {
        amenity: 'Guest House',
        amountPerDay: '$15.00',
        status: 'paid',
    },
    {
        amenity: 'Common Plot',
        amountPerDay: '$15.00',
        status: 'free',
    },
];

const SelectAmenityScreen = () => {

    const navigation = useNavigation();   

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Select Amenities'} />
                {amenitiesInfo()}
            </View>
        </View>
    )

    function amenitiesInfo() {
        const renderItem = ({ item }) => (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.push('bookNewAmenity/bookNewAmenityScreen') }}
                style={styles.amenityWrapper}
            >
                <View style={{ flex: 1, marginRight: Sizes.fixPadding }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                        {item.amenity}
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                        {item.amountPerDay} / day
                    </Text>
                </View>
                <Text style={item.status == 'paid' ? { ...Fonts.greenColor16SemiBold } : { ...Fonts.primaryColor16SemiBold }}>
                    {item.status == 'paid' ? 'Paid' : 'Free'}
                </Text>
            </TouchableOpacity>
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

export default SelectAmenityScreen

const styles = StyleSheet.create({
    amenityWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        ...CommonStyles.rowAlignCenter,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5,
        padding: Sizes.fixPadding + 5.0
    }
})