import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { CalendarView } from '../../components/calendar'
import moment from 'moment'
import { DefaultTheme, PaperProvider } from 'react-native-paper';
import { TimePickerModal } from 'react-native-paper-dates';
import { enGB, registerTranslation } from 'react-native-paper-dates'
import { useNavigation } from 'expo-router'
registerTranslation('en', enGB)

const noteList = [
    'Maximum Capacity 50 People.',
    'Book before atleast 2 days.'
];

const BookNewAmenityScreen = () => {

    const navigation = useNavigation();

    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedDate, setSelectedDate] = useState('');
    const [finalSelectedDate, setFinalSelectedDate] = useState('');
    const [showToCalendar, setShowToCalendar] = useState(false);
    const [selectedToDate, setSelectedToDate] = useState('');
    const [finalSelectedToDate, setFinalSelectedToDate] = useState('');
    const [showFromTimer, setShowFromTimer] = useState(false);
    const [selectTime, setSelectTime] = useState('');
    const [selectToTime, setSelectToTime] = useState('');
    const [timerOpenFor, setTimerOpenFor] = useState();

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Book Amenity'} />
                <ScrollView
                    automaticallyAdjustKeyboardInsets={true}
                    showsVerticalScrollIndicator={false}
                >
                    {amenityInfo()}
                    {dateInfo()}
                    {timeInfo()}
                    {noteInfo()}
                </ScrollView>
            </View>
            {amountDayAndProceedButton()}
            {calendarView()}
            {calendarToView()}
        </View>
    )

    function timePicker() {
        return (
            <PaperProvider
                theme={{
                    colors: {
                        ...DefaultTheme.colors,
                        primary: Colors.primaryColor,
                        surface: Colors.whiteColor,
                        primaryContainer: Colors.lightPrimaryColor,
                        onPrimaryContainer: Colors.primaryColor,
                        onPrimary: Colors.whiteColor,
                        outline: Colors.primaryColor,
                        onSurfaceVariant: Colors.primaryColor,
                        surfaceVariant: Colors.lightPrimaryColor,
                        onSurface: Colors.primaryColor,
                    },
                }}>
                <TimePickerModal
                    visible={showFromTimer}
                    onDismiss={() => { setShowFromTimer(false) }}
                    onConfirm={({ hours, minutes }) => {
                        const period = hours >= 12 ? "PM" : "AM";
                        const formattedHours = hours % 12 || 12;
                        const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
                        const finalTime = `${formattedHours < 10 ? `0${formattedHours}` : formattedHours}:${formattedMinutes} ${period}`;
                        timerOpenFor == 'from' ? setSelectTime(finalTime) : setSelectToTime(finalTime);
                        setShowFromTimer(false);
                    }}
                    locale='en'
                    use24HourClock={false}
                    inputFontSize={45}
                />
            </PaperProvider>
        )
    }

    function calendarToView() {
        return (
            <CalendarView
                selectedDate={selectedToDate}
                setSelectedDate={setSelectedToDate}
                showCalendar={showToCalendar}
                setShowCalendar={setShowToCalendar}
                finalSelectedDate={finalSelectedToDate}
                setFinalSelectedDate={setFinalSelectedToDate}
            />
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

    function amountDayAndProceedButton() {
        return (
            <View style={{ backgroundColor: Colors.whiteColor }}>
                <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding + 5.0 }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Total Day
                    </Text>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        3 Day
                    </Text>
                </View>
                <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding * 2.0, }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        Total Payment
                    </Text>
                    <Text style={{ ...Fonts.blackColor16Medium }}>
                        $60.00
                    </Text>
                </View>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { navigation.push('creditCard/creditCardScreen') }}
                    style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
                >
                    <Text style={{ ...Fonts.whiteColor18Bold }}>
                        Proceed To Pay
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }

    function noteInfo() {
        return (
            <View>
                <View style={{ backgroundColor: Colors.lightPrimaryColor, padding: Sizes.fixPadding + 5.0 }}>
                    <Text style={{ ...Fonts.primaryColor16Bold }}>
                        Note
                    </Text>
                </View>
                <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                    {
                        noteList.map((item, index) => (
                            <View
                                key={`${index}`}
                                style={{ ...CommonStyles.rowAlignCenter, marginBottom: Sizes.fixPadding }}
                            >
                                <Text style={{ ...Fonts.grayColor14Medium }}>
                                    •
                                </Text>
                                <Text style={{ flex: 1, ...Fonts.grayColor14Medium, marginLeft: Sizes.fixPadding - 5.0 }}>
                                    {item}
                                </Text>
                            </View>
                        ))
                    }
                </View>
            </View>
        )
    }

    function timeInfo() {
        return (
            <View>
                <View style={{ backgroundColor: Colors.lightPrimaryColor, padding: Sizes.fixPadding + 5.0 }}>
                    <Text style={{ ...Fonts.primaryColor16Bold }}>
                        Select Time
                    </Text>
                </View>
                <View
                    style={{
                        ...CommonStyles.rowAlignCenter,
                        marginHorizontal: Sizes.fixPadding,
                        marginVertical: Sizes.fixPadding * 2.5
                    }}
                >
                    <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                        <Text style={{ ...Fonts.blackColor16Medium }}>
                            From
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => { setTimerOpenFor('from'); setShowFromTimer(true) }}
                            style={styles.dateTimeBox}
                        >
                            <Text style={selectTime ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }}>
                                {selectTime ? selectTime : 'Select Time'}
                            </Text>
                        </TouchableOpacity>
                        {timePicker()}
                    </View>
                    <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                        <Text style={{ ...Fonts.blackColor16Medium }}>
                            To
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => { setTimerOpenFor('to'); setShowFromTimer(true) }}
                            style={styles.dateTimeBox}
                        >
                            <Text style={selectToTime ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }}>
                                {selectToTime ? selectToTime : 'Select Time'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }

    function dateInfo() {
        return (
            <View>
                <View style={{ backgroundColor: Colors.lightPrimaryColor, padding: Sizes.fixPadding + 5.0 }}>
                    <Text style={{ ...Fonts.primaryColor16Bold }}>
                        Select Date
                    </Text>
                </View>
                <View
                    style={{
                        ...CommonStyles.rowAlignCenter,
                        marginHorizontal: Sizes.fixPadding,
                        marginVertical: Sizes.fixPadding * 2.5
                    }}
                >
                    <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                        <Text style={{ ...Fonts.blackColor16Medium }}>
                            From
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => { finalSelectedDate && setSelectedDate(finalSelectedDate); setShowCalendar(true) }}
                            style={styles.dateTimeBox}
                        >
                            <Text style={finalSelectedDate ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }}>
                                {finalSelectedDate ? moment(finalSelectedDate).format('DD MMM YYYY') : 'Select Date'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                        <Text style={{ ...Fonts.blackColor16Medium }}>
                            To
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => { finalSelectedToDate && setSelectedToDate(finalSelectedToDate); setShowToCalendar(true) }}
                            style={styles.dateTimeBox}
                        >
                            <Text style={finalSelectedToDate ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }}>
                                {finalSelectedToDate ? moment(finalSelectedToDate).format('DD MMM YYYY') : 'Select Date'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }

    function amenityInfo() {
        return (
            <View style={styles.amenityWrapper}>
                <View style={{ flex: 1, marginRight: Sizes.fixPadding }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                        Community Hall
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                        $60.00 / day
                    </Text>
                </View>
                <Text style={{ ...Fonts.greenColor16SemiBold }}>
                    Paid
                </Text>
            </View>
        )
    }
}

export default BookNewAmenityScreen

const styles = StyleSheet.create({
    amenityWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        ...CommonStyles.rowAlignCenter,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginVertical: Sizes.fixPadding * 2.5,
        padding: Sizes.fixPadding + 5.0
    },
    dateTimeBox: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginTop: Sizes.fixPadding,
    }
})