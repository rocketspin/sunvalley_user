import { ScrollView, StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Colors, CommonStyles, Fonts, screenWidth, Sizes } from '../../constants/styles';
import MyStatusBar from '../../components/myStatusBar';
import { Header } from '../../components/header';
import Ionicons from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from 'expo-router';
import { CalendarView } from '../../components/calendar';

const AddGuestScreen = () => {

    const navigation = useNavigation();

    const [guestName, setGuestName] = useState('');
    const [mobileNumber, setMobileNumber] = useState("");
    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedDate, setSelectedDate] = useState('');
    const [finalSelectedDate, setFinalSelectedDate] = useState('');
    const [sendGatePass, setSendGatePass] = useState(true);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header='Add' />
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    automaticallyAdjustKeyboardInsets={true}
                >
                    {addGuestView()}
                    {guestNameInfo()}
                    {mobileNumberInfo()}
                    {dateInfo()}
                    {gatePassInfo()}
                </ScrollView>
            </View>
            {submitButton()}
            {calendarView()}
        </View>
    )

    function calendarView() {
        return (
            <CalendarView
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                showCalendar={showCalendar}
                setShowCalendar={setShowCalendar}
                finalSelectedDate={finalSelectedDate}
                setFinalSelectedDate={setFinalSelectedDate}
            />
        )
    }

    function submitButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.pop() }}
                style={{ ...CommonStyles.buttonStyle, margin: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Submit
                </Text>
            </TouchableOpacity>
        )
    }

    function gatePassInfo() {
        return (
            <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { setSendGatePass(!sendGatePass) }}
                    style={{ ...styles.checkBoxStyle, backgroundColor: sendGatePass ? Colors.primaryColor : Colors.whiteColor, }}
                >
                    <MaterialIcons
                        name='check'
                        color={Colors.whiteColor}
                        size={16}
                    />
                </TouchableOpacity>
                <Text numberOfLines={1} style={{ ...Fonts.primaryColor14Medium, flex: 1, marginLeft: Sizes.fixPadding }}>
                    Send GatePass to the guest.
                </Text>
            </View>
        )
    }

    function dateInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Select Date
                </Text>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { finalSelectedDate && setSelectedDate(finalSelectedDate); setShowCalendar(true) }}
                    style={{ ...styles.textFieldWrapper, ...CommonStyles.rowAlignCenter }}
                >
                    <Text style={{ ...finalSelectedDate ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }, flex: 1 }}>
                        {finalSelectedDate ? moment(finalSelectedDate).format('DD MMM YYYY') : 'Select Date'}
                    </Text>
                    <Ionicons
                        name={'caret-down-outline'}
                        color={Colors.blackColor}
                        size={18}
                    />
                </TouchableOpacity>
            </View>
        )
    }

    function mobileNumberInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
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

    function guestNameInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Guest Name
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Guest Name'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={guestName}
                        onChangeText={(text) => { setGuestName(text) }}
                    />
                </View>
            </View>
        )
    }

    function addGuestView() {
        return (
            <View style={styles.optionBox}>
                <Image
                    source={require('../../assets/images/authBg.png')}
                    style={styles.optionBgImage}
                />
                <View style={styles.optionBoxOverlay}>
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16SemiBold, margin: Sizes.fixPadding + 5.0 }}>
                        Add Guest
                    </Text>
                    <Image
                        source={require('../../assets/images/options/addGuest.png')}
                        style={{ width: screenWidth / 5.0, height: screenWidth / 5.0, }}
                    />
                </View>
            </View>
        )
    }
}

export default AddGuestScreen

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
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        marginVertical: Sizes.fixPadding * 3.5,
        width: screenWidth / 2.34,
        alignSelf: 'center'
    },
    textFieldWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginTop: Sizes.fixPadding
    },    
    checkBoxStyle: {
        width: 20.0,
        height: 20.0,
        borderRadius: Sizes.fixPadding - 5.0,
        ...CommonStyles.center,
        borderColor: Colors.primaryColor,
        borderWidth: 1.0,
    }
})