import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes, screenHeight } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Ionicons from 'react-native-vector-icons/Ionicons'
import SelectDropdown from 'react-native-select-dropdown';
import { useNavigation } from 'expo-router'
import { PickImageOptionSheet } from '../../components/pickImageOptionSheet'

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

const EditProfileScreen = () => {

    const navigation = useNavigation();

    const [userName, setUserName] = useState('Kerry Richard');
    const [email, setEmail] = useState('kerryrichard@gmail.com');
    const [mobileNumber, setMobileNumber] = useState("+91 9254875968");
    const [selectedSociety, setSelectedSociety] = useState('Happiness Chasers');
    const [selectedBuilding, setSelectedBuilding] = useState('Mannat');
    const [selectedFlatNumber, setSelectedFlatNumber] = useState('B-403');
    const [showChangePhotoSheet, setShowChangePhotoSheet] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Edit Profile'} />
                <ScrollView
                    automaticallyAdjustKeyboardInsets={true}
                    showsVerticalScrollIndicator={false}
                >
                    {userPhotoWithChangeOption()}
                    {nameInfo()}
                    {emailInfo()}
                    {mobileNumberInfo()}
                    {societyInfo()}
                    {buildingInfo()}
                    {flatNumberInfo()}
                </ScrollView>
            </View>
            {saveButton()}
            <PickImageOptionSheet
                title='Change Profile Photo'
                show={showChangePhotoSheet}
                setShow={setShowChangePhotoSheet}
            />
        </View>
    )

    function saveButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.pop() }}
                style={{ ...CommonStyles.buttonStyle, margin: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold, }}>
                    Save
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
                    onSelect={(selectedItem, index) => { setSelectedFlatNumber(selectedItem.title) }}
                    renderButton={(selectedItem, isOpened) => {
                        return (
                            <View style={styles.dropDownBox}>
                                <Text style={{ flex: 1, ...selectedFlatNumber ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium } }}>
                                    {(selectedFlatNumber && selectedFlatNumber) || 'Select Your Flat Number'}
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
                    dropdownStyle={{ ...styles.dropDownStyle, height: screenHeight / 2.5 }}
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
                    onSelect={(selectedItem, index) => { setSelectedBuilding(selectedItem.title) }}
                    renderButton={(selectedItem, isOpened) => {
                        return (
                            <View style={styles.dropDownBox}>
                                <Text style={{ flex: 1, ...selectedBuilding ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium } }}>
                                    {(selectedBuilding && selectedBuilding) || 'Select Your Building'}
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
                                <Text style={{ flex: 1, ...selectedSociety ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium } }}>
                                    {(selectedSociety && selectedSociety) || 'Select Your Society'}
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

    function mobileNumberInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Mobile Number
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Mobile Number'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={mobileNumber}
                        onChangeText={(text) => { setMobileNumber(text) }}
                        keyboardType='phone-pad'
                    />
                </View>
            </View>
        )
    }

    function emailInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Email Address
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Email Address'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={email}
                        onChangeText={(text) => { setEmail(text) }}
                        keyboardType='email-address'
                    />
                </View>
            </View>
        )
    }

    function nameInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Name
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Name'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={userName}
                        onChangeText={(text) => { setUserName(text) }}
                    />
                </View>
            </View>
        )
    }

    function userPhotoWithChangeOption() {
        return (
            <View style={{ ...CommonStyles.center, marginVertical: Sizes.fixPadding * 4.0, marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <View style={{ ...CommonStyles.center }}>
                    <Image
                        source={require('../../assets/images/users/user1.png')}
                        style={{ width: 100.0, height: 100.0, borderRadius: 50.0, }}
                    />
                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => { setShowChangePhotoSheet(true) }}
                        style={styles.changeOptionCircle}
                    >
                        <MaterialIcons
                            name='camera-alt'
                            color={Colors.primaryColor}
                            size={20}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
}

export default EditProfileScreen

const styles = StyleSheet.create({
    changeOptionCircle: {
        width: 36.0,
        height: 36.0,
        borderRadius: 18.0,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        ...CommonStyles.center,
        position: 'absolute',
        right: -2.0,
        bottom: -2.0
    },
    textFieldWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginTop: Sizes.fixPadding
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
})