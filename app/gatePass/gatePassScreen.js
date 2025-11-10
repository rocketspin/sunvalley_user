import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Sizes, Fonts, screenWidth } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'

const GatePassScreen = () => {

    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                {header()}
                <ScrollView showsVerticalScrollIndicator={false}>
                    {passInfo()}
                    {shareAndDownloadInfo()}
                </ScrollView>
            </View>
        </View>
    )

    function shareAndDownloadInfo() {
        return (
            <View style={styles.shareAndDownloadButtonWrapper}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { }}
                    style={{ ...styles.shareAndDownloadButton }}
                >
                    <MaterialIcons
                        name='share'
                        color={Colors.whiteColor}
                        size={20}
                    />
                    <Text style={{ ...Fonts.whiteColor18Bold, marginLeft: Sizes.fixPadding - 5.0 }}>
                        Share
                    </Text>
                </TouchableOpacity>
                <View style={{ backgroundColor: Colors.whiteColor, width: 2.0, height: '100%' }} />
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { navigation.pop() }}
                    style={{ ...styles.shareAndDownloadButton }}
                >
                    <MaterialIcons
                        name='file-download'
                        color={Colors.whiteColor}
                        size={22}
                    />
                    <Text numberOfLines={1} style={{ ...Fonts.whiteColor18Bold, marginLeft: Sizes.fixPadding - 5.0 }}>
                        Download
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }

    function passInfo() {
        return (
            <View style={styles.passInfoWrapper}>
                <View style={styles.gatePassHeader}>
                    <Text style={{ ...Fonts.primaryColor16Bold, textAlign: 'center' }}>
                        Gate Pass
                    </Text>
                </View>
                <View style={{ ...CommonStyles.center, marginVertical: Sizes.fixPadding * 4.0 }}>
                    <Image
                        source={require('../../assets/images/icons/qrCode.png')}
                        style={{ width: screenWidth / 3.0, height: screenWidth / 3.0, }}
                    />
                    <View style={styles.codeBox}>
                        <Text style={{ ...Fonts.primaryColor18Bold }}>
                            584575
                        </Text>
                    </View>
                    <Text style={{ marginHorizontal: Sizes.fixPadding * 2.0, ...Fonts.blackColor14Medium, textAlign: 'center' }}>
                        Show QR Code or tell OTP to guard
                    </Text>
                    <View style={styles.divider} />
                    <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                        <Text numberOfLines={1} style={{ ...Fonts.blackColor16SemiBold }}>
                            Brooklyn Simmons
                        </Text>
                        <Text numberOfLines={1} style={{ textAlign: 'center', ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                            Guest at B-403
                        </Text>
                    </View>
                </View>
            </View>
        )
    }

    function header() {
        return (
            <View style={styles.headerWrapper}>
                <MaterialIcons
                    name='close'
                    color={Colors.whiteColor}
                    size={26}
                    onPress={() => { navigation.pop() }}
                />
                <Text numberOfLines={1} style={{ ...Fonts.whiteColor18Bold, flex: 1, marginLeft: Sizes.fixPadding + 5.0 }}>
                    GatePass
                </Text>
            </View>
        )
    }
}

export default GatePassScreen

const styles = StyleSheet.create({
    headerWrapper: {
        backgroundColor: Colors.primaryColor,
        padding: Sizes.fixPadding * 2.0,
        borderBottomLeftRadius: Sizes.fixPadding * 2.0,
        borderBottomRightRadius: Sizes.fixPadding * 2.0,
        ...CommonStyles.rowAlignCenter
    },
    codeBox: {
        backgroundColor: Colors.lightPrimaryColor,
        borderRadius: Sizes.fixPadding,
        paddingVertical: Sizes.fixPadding + 5.0,
        paddingHorizontal: Sizes.fixPadding * 4.2,
        marginVertical: Sizes.fixPadding * 2.5
    },
    divider: {
        width: '100%',
        height: 2.0,
        backgroundColor: Colors.lightWhiteColor,
        marginVertical: Sizes.fixPadding * 4.0
    },
    gatePassHeader: {
        borderTopLeftRadius: Sizes.fixPadding,
        borderTopRightRadius: Sizes.fixPadding,
        backgroundColor: Colors.lightPrimaryColor,
        padding: Sizes.fixPadding + 5.0
    },
    passInfoWrapper: {
        ...CommonStyles.shadow,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginVertical: Sizes.fixPadding * 2.5,
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding
    },
    shareAndDownloadButton: {
        flex: 1,
        ...CommonStyles.rowAlignCenter,
        ...CommonStyles.center,
        padding: Sizes.fixPadding + 5.0
    },
    shareAndDownloadButtonWrapper: {
        ...CommonStyles.rowAlignCenter,
        backgroundColor: Colors.primaryColor,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.0
    }
})