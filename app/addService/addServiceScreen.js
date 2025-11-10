import { ScrollView, StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import MyStatusBar from '../../components/myStatusBar';
import { Header } from '../../components/header';
import { Colors, Fonts, CommonStyles, screenWidth, Sizes } from '../../constants/styles';
import { CalendarView } from '../../components/calendar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import moment from 'moment';
import { useNavigation } from 'expo-router';

const AddServiceScreen = () => {

    const navigation = useNavigation();

    const [serviceMan, setServiceMan] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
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
                    automaticallyAdjustKeyboardInsets={true}
                    showsVerticalScrollIndicator={false}
                >
                    {addServiceView()}
                    {serviceManInfo()}
                    {companyNameInfo()}
                    {mobileNumberInfo()}
                    {dateInfo()}
                    {gatePassInfo()}
                </ScrollView>
            </View>
            {submitButton()}
            {calendarView()}
        </View>
    )

    function gatePassInfo() {
        return (
            <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding * 2.0, marginBottom: Sizes.fixPadding * 2.5 }}>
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

    function dateInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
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
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Mobile number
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

    function companyNameInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Company Name
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Company Name'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={companyName}
                        onChangeText={(text) => { setCompanyName(text) }}
                    />
                </View>
            </View>
        )
    }

    function serviceManInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Service Man Name
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Service Man Name'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={serviceMan}
                        onChangeText={(text) => { setServiceMan(text) }}
                    />
                </View>
            </View>
        )
    }

    function addServiceView() {
        return (
            <View style={styles.optionBox}>
                <Image
                    source={require('../../assets/images/authBg.png')}
                    style={styles.optionBgImage}
                />
                <View style={styles.optionBoxOverlay}>
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16SemiBold, margin: Sizes.fixPadding + 5.0 }}>
                        Add Service
                    </Text>
                    <Image
                        source={require('../../assets/images/options/addService.png')}
                        style={{ width: screenWidth / 5.0, height: screenWidth / 5.0, }}
                    />
                </View>
            </View>
        )
    }
}

export default AddServiceScreen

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