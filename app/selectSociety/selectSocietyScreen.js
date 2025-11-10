import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Modal } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, screenHeight, screenWidth, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import SelectDropdown from 'react-native-select-dropdown';
import { useNavigation } from 'expo-router';
import { Circle } from 'react-native-animated-spinkit';

const societyData = [
    { title: 'Happiness Chasers' },
    { title: 'Clan Happiness' },
    { title: 'The Risen' },
    { title: 'The Write Club' },
    { title: 'Freedom Guild' },
];

const buildingData = [
    { title: 'Aravindam House' },
    { title: 'Gallery Gardens' },
    { title: 'Haven Hill' },
    { title: 'Mannat' },
    { title: 'Celestial Court' }
];

const flatNumberData = [
    { title: 'A-101' },
    { title: 'A-102' },
    { title: 'A-103' },
    { title: 'A-104' },
    { title: 'B-101' },
    { title: 'B-102' },
    { title: 'B-103' },
    { title: 'B-104' },
    { title: 'C-101' },
    { title: 'C-102' },
    { title: 'C-103' },
    { title: 'C-104' },
];

const SelectSocietyScreen = () => {

    const navigation = useNavigation();

    const [selectedSociety, setSelectedSociety] = useState('');
    const [selectedBuilding, setSelectedBuilding] = useState('');
    const [selectedFlatNumber, setSelectedFlatNumber] = useState('');
    const [isLoading, setisLoading] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1, zIndex: 1 }}>
                {header()}
                <ScrollView
                    automaticallyAdjustKeyboardInsets={true}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingVertical: Sizes.fixPadding * 2.0 }}
                >
                    {societyInfo()}
                    {buildingInfo()}
                    {flatNumberInfo()}
                    {continueButton()}
                </ScrollView>
            </View>
            {bgImage()}
            {loadingDialog()}
        </View>
    )

    function loadingDialog() {
        return (
            <Modal
                animationType="fade"
                transparent={true}
                visible={isLoading}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <View style={{ justifyContent: "center", flex: 1 }}>
                        <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => { }}
                            style={styles.dialogStyle}
                        >
                            <View style={{ ...CommonStyles.center }}>
                                <Circle size={50} color={Colors.primaryColor} />
                                <Text style={{ ...Fonts.primaryColor18SemiBold, marginTop: Sizes.fixPadding }}>
                                    Please wait
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        )
    }

    function continueButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => {
                    setisLoading(true);
                    setTimeout(() => {
                        setisLoading(false);
                        navigation.push('(tabs)')
                    }, 2000);

                }}
                style={{ ...CommonStyles.buttonStyle, marginTop: Sizes.fixPadding * 4.0, marginBottom: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Continue
                </Text>
            </TouchableOpacity>
        )
    }

    function flatNumberInfo() {
        return (
            <View style={{ margin: Sizes.fixPadding * 2.0, }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Select Flat Number
                </Text>
                <SelectDropdown
                    data={flatNumberData}
                    menuPosition='absolute'
                    menuPlacement="top"
                    onSelect={(selectedItem, index) => {
                        setSelectedFlatNumber(selectedItem.title);
                    }}
                    renderButton={(selectedItem, isOpened) => {
                        return (
                            <View style={styles.dropDownBox}>
                                <Text style={{ flex: 1, ...selectedItem ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium } }}>
                                    {(selectedItem && selectedItem.title) || 'Select Your Flat Number'}
                                </Text>
                                <Ionicons
                                    name={isOpened ? 'caret-up-outline' : 'caret-down-outline'}
                                    color={Colors.blackColor}
                                    size={18}
                                />
                            </View>
                        );
                    }}
                    renderItem={(item, index, isSelected) => {
                        return (
                            <View style={{ marginTop: index == 0 && Sizes.fixPadding * 2.0, marginBottom: index == flatNumberData.length - 1 && Sizes.fixPadding * 2.0 }}>
                                <Text style={{ ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding * 2.0 }}>{item.title}</Text>
                                {index !== flatNumberData.length - 1 && <View style={{ backgroundColor: Colors.lightGraycolor, height: 1.0, marginVertical: Sizes.fixPadding + 5.0 }} />}
                            </View>
                        );
                    }}
                    showsVerticalScrollIndicator={false}
                    dropdownStyle={{
                        ...styles.dropDownStyle,
                        height: screenHeight / 2.5,
                    }}
                />
            </View>
        )
    }

    function buildingInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding - 5.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Select Building
                </Text>
                <SelectDropdown
                    data={buildingData}
                    onSelect={(selectedItem, index) => {
                        setSelectedBuilding(selectedItem.title);
                    }}
                    renderButton={(selectedItem, isOpened) => {
                        return (
                            <View style={styles.dropDownBox}>
                                <Text style={{ flex: 1, ...selectedItem ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium } }}>
                                    {(selectedItem && selectedItem.title) || 'Select Your Building'}
                                </Text>
                                <Ionicons
                                    name={isOpened ? 'caret-up-outline' : 'caret-down-outline'}
                                    color={Colors.blackColor}
                                    size={18}
                                />
                            </View>
                        );
                    }}
                    renderItem={(item, index, isSelected) => {
                        return (
                            <View style={{ marginTop: index == 0 && Sizes.fixPadding * 2.0, marginBottom: index == buildingData.length - 1 && Sizes.fixPadding * 2.0 }}>
                                <Text style={{ ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding * 2.0 }}>{item.title}</Text>
                                {index !== buildingData.length - 1 && <View style={{ backgroundColor: Colors.lightGraycolor, height: 1.0, marginVertical: Sizes.fixPadding + 5.0 }} />}
                            </View>
                        );
                    }}
                    showsVerticalScrollIndicator={false}
                    dropdownStyle={styles.dropDownStyle}
                />
            </View>
        )
    }

    function societyInfo() {
        return (
            <View style={{ margin: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Select Society
                </Text>
                <SelectDropdown
                    data={societyData}
                    onSelect={(selectedItem, index) => {
                        setSelectedSociety(selectedItem.title);
                    }}
                    renderButton={(selectedItem, isOpened) => {
                        return (
                            <View style={styles.dropDownBox}>
                                <Text style={{ flex: 1, ...selectedItem ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium } }}>
                                    {(selectedItem && selectedItem.title) || 'Select Your Society'}
                                </Text>
                                <Ionicons
                                    name={isOpened ? 'caret-up-outline' : 'caret-down-outline'}
                                    color={Colors.blackColor}
                                    size={18}
                                />
                            </View>
                        );
                    }}
                    renderItem={(item, index, isSelected) => {
                        return (
                            <View style={{ marginTop: index == 0 && Sizes.fixPadding * 2.0, marginBottom: index == societyData.length - 1 && Sizes.fixPadding * 2.0 }}>
                                <Text style={{ ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding * 2.0 }}>{item.title}</Text>
                                {index !== societyData.length - 1 && <View style={{ backgroundColor: Colors.lightGraycolor, height: 1.0, marginVertical: Sizes.fixPadding + 5.0 }} />}
                            </View>
                        );
                    }}
                    showsVerticalScrollIndicator={false}
                    dropdownStyle={styles.dropDownStyle}
                />
            </View>
        )
    }

    function bgImage() {
        return (
            <Image
                source={require('../../assets/images/authBg.png')}
                style={styles.authBgImage}
            />
        )
    }

    function header() {
        return (
            <View style={styles.headerWrapper}>
                <MaterialIcons
                    name='keyboard-backspace'
                    color={Colors.whiteColor}
                    size={26}
                    onPress={() => { navigation.pop() }}
                />
                <View style={{ flex: 1, marginLeft: Sizes.fixPadding }}>
                    <Text style={{ ...Fonts.whiteColor20SemiBold }}>
                        Select Society
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.whiteColor16Medium, opacity: 0.6, marginTop: Sizes.fixPadding + 5.0 }}>
                        Select your society listed in app.
                    </Text>
                </View>
            </View>
        )
    }
}

export default SelectSocietyScreen

const styles = StyleSheet.create({
    headerWrapper: {
        backgroundColor: Colors.primaryColor,
        borderBottomLeftRadius: Sizes.fixPadding * 2.0,
        borderBottomRightRadius: Sizes.fixPadding * 2.0,
        padding: Sizes.fixPadding * 2.0,
        flexDirection: 'row'
    },
    authBgImage: {
        width: '100%',
        height: 330.0,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        opacity: 0.2,
    },
    dropDownBox: {
        ...CommonStyles.rowAlignCenter,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
    },
    dropDownStyle: {
        marginTop: -50.0,
        marginBottom: -50.0,
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.whiteColor,
        maxHeight: screenHeight / 2.5,
    },
    dialogStyle: {
        backgroundColor: Colors.whiteColor,
        width: screenWidth - 40,
        alignSelf: 'center',
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding * 3.0,
    },
})