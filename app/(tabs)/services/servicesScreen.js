import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Fonts, screenWidth, Sizes } from '../../../constants/styles'
import { useNavigation } from 'expo-router';

const servicesList = [
    {
        option: 'Home Cleaning',
        image: require('../../../assets/images/services/cleaner.png'),
    },
    {
        option: 'Home Painting',
        image: require('../../../assets/images/services/painter.png'),
    },
    {
        option: 'Carpenter Service',
        image: require('../../../assets/images/services/carpenter.png'),
    },
    {
        option: 'Packers & Movers',
        image: require('../../../assets/images/services/packager.png'),
    },
    {
        option: 'Appliances Repair',
        image: require('../../../assets/images/services/applianceRepair.png'),
    },
    {
        option: 'Plumbing Service',
        image: require('../../../assets/images/services/plumber.png'),
    },
    {
        option: 'Home Sanitize',
        image: require('../../../assets/images/services/pestControl.png'),
    },
    {
        option: 'Hair & Beauty',
        image: require('../../../assets/images/services/beauty.png'),
    },
    {
        option: 'Laundry Service',
        image: require('../../../assets/images/services/laundry.png'),
    },
    {
        option: 'Cooking Service',
        image: require('../../../assets/images/services/cooking.png'),
    },
    {
        option: 'Electric Service',
        image: require('../../../assets/images/services/electric.png'),
    },
    {
        option: 'Gardening Service',
        image: require('../../../assets/images/services/gardening.png'),
    },
];

const ServicesScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            {header()}
            {servicesInfo()}
        </View>
    )

    function servicesInfo() {
        const renderItem = ({ item }) => (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.push('serviceDetail/serviceDetailScreen', { item: JSON.stringify(item) }) }}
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
                data={servicesList}
                renderItem={renderItem}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: Sizes.fixPadding, paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }

    function header() {
        return (
            <View style={{ backgroundColor: Colors.primaryColor, borderBottomLeftRadius: Sizes.fixPadding * 2.0, borderBottomRightRadius: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.whiteColor18Bold, margin: Sizes.fixPadding * 2.0 }}>
                    Services
                </Text>
            </View>
        )
    }
}

export default ServicesScreen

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