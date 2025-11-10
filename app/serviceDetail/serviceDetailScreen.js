import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Modal, TouchableWithoutFeedback, TextInput, } from 'react-native'
import React, { useState } from 'react'
import { Colors, Fonts, CommonStyles, screenWidth, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { useLocalSearchParams } from 'expo-router'
import { Header } from '../../components/header'
import { CalendarView } from '../../components/calendar'
import Ionicons from 'react-native-vector-icons/Ionicons'
import moment from 'moment'
import { DefaultTheme, PaperProvider } from 'react-native-paper';
import { TimePickerModal } from 'react-native-paper-dates';
import { enGB, registerTranslation } from 'react-native-paper-dates'
import { useNavigation } from 'expo-router'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
registerTranslation('en', enGB);

const serviceTypeList = [
    {
        id: '1',
        service: 'Carpet Cleaning',
        isSelected: false,
    },
    {
        id: '2',
        service: 'Sofa Cleaning',
        isSelected: false,
    },
    {
        id: '3',
        service: 'Full Home Clean',
        isSelected: false,
    },
    {
        id: '4',
        service: 'Floor Clean',
        isSelected: false,
    },
    {
        id: '5',
        service: 'Aquarium Clean',
        isSelected: false,
    },
];

const ServiceDetailScreen = () => {

    const navigation = useNavigation();

    const { item } = useLocalSearchParams();
    const service = JSON.parse(item);

    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedDate, setSelectedDate] = useState('');
    const [finalSelectedDate, setFinalSelectedDate] = useState('');
    const [showFromTimer, setShowFromTimer] = useState(false);
    const [selectTime, setSelectTime] = useState('');
    const [serviceTypes, setServiceTypes] = useState(serviceTypeList);
    const [selectedServiceTypes, setSelectedServiceTypes] = useState([]);
    const [showServiceTypeSheet, setShowServiceTypeSheet] = useState(false);
    const [description, setDescription] = useState('');

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={service.option} />
                <ScrollView automaticallyAdjustKeyboardInsets={true} showsVerticalScrollIndicator={false}>
                    {serviceView()}
                    {dateInfo()}
                    {timeInfo()}
                    {serviceTypeInfo()}
                    {briefDescriptionInfo()}
                </ScrollView>
            </View>
            {calendarView()}
            {serviceTypeSheet()}
            {submitButton()}
        </View>
    )

    function submitButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.pop() }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Submit
                </Text>
            </TouchableOpacity>
        )
    }

    function briefDescriptionInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Brief your complaint
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Brief your complaint '
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={4}
                        multiline
                        style={styles.descriptionField}
                        value={description}
                        onChangeText={(text) => { setDescription(text) }}
                        textAlignVertical='top'
                    />
                </View>
            </View>
        )
    }

    function updateServiceSelection({ id }) {
        const newList = serviceTypes.map((item) => {
            if (item.id === id) {
                return { ...item, isSelected: !item.isSelected }
            }
            else {
                return item;
            }
        })
        setServiceTypes(newList);
    }

    function serviceTypeSheet() {
        return (
            <Modal
                animationType="slide"
                transparent={true}
                visible={showServiceTypeSheet}
                onRequestClose={() => { setShowServiceTypeSheet(false) }}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => { setShowServiceTypeSheet(false) }}
                    style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <View style={{ justifyContent: "flex-end", flex: 1 }}>
                        <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => { }}
                            style={{
                                backgroundColor: Colors.whiteColor,
                                borderTopLeftRadius: Sizes.fixPadding * 2.0,
                                borderTopRightRadius: Sizes.fixPadding * 2.0
                            }}
                        >
                            <Text style={{ textAlign: 'center', ...Fonts.blackColor16SemiBold, marginVertical: Sizes.fixPadding * 2.5 }}>
                                Select Service
                            </Text>
                            <ScrollView showsVerticalScrollIndicator={false}>
                                <TouchableWithoutFeedback>
                                    <View style={{ marginBottom: Sizes.fixPadding }}>
                                        {
                                            serviceTypes.map((item, index) => (
                                                <View
                                                    key={`${index}`}
                                                >
                                                    <TouchableOpacity
                                                        activeOpacity={0.8}
                                                        onPress={() => { updateServiceSelection({ id: item.id }) }}
                                                        style={{ ...CommonStyles.rowAlignCenter }}
                                                    >
                                                        <Text numberOfLines={1} style={{ flex: 1, ...Fonts.blackColor16Medium, marginHorizontal: Sizes.fixPadding * 2.0 }}>
                                                            {item.service}
                                                        </Text>
                                                        {item.isSelected && <MaterialIcons
                                                            name='check'
                                                            color={Colors.greenColor}
                                                            size={20}
                                                            style={{ marginRight: Sizes.fixPadding * 2.0 }}
                                                        />}
                                                    </TouchableOpacity>
                                                    {index !== serviceTypeList.length - 1 && <View style={{ backgroundColor: Colors.lightWhiteColor, height: 2.0, marginVertical: Sizes.fixPadding + 5.0 }} />}
                                                </View>
                                            ))
                                        }
                                    </View>
                                </TouchableWithoutFeedback>
                            </ScrollView>
                            <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding, marginVertical: Sizes.fixPadding * 2.5 }}>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => { setShowServiceTypeSheet(false) }}
                                    style={{ ...styles.sheetSmallButton, backgroundColor: Colors.whiteColor }}
                                >
                                    <Text style={{ ...Fonts.blackColor16Medium }}>
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => { setSelectedServiceTypes(serviceTypes.filter((item) => item.isSelected), setShowServiceTypeSheet(false)) }}
                                    style={{ ...styles.sheetSmallButton, backgroundColor: Colors.primaryColor }}
                                >
                                    <Text style={{ ...Fonts.whiteColor16Bold }}>
                                        Save
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        )
    }

    function serviceTypeInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Select Service Type
                </Text>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                        const newList = serviceTypes.map((item) => {
                            if (selectedServiceTypes.some(el => el.service === item.service)) {
                                return { ...item, isSelected: true }
                            }
                            else {
                                return { ...item, isSelected: false }
                            }
                        })
                        setServiceTypes(newList);
                        setShowServiceTypeSheet(true)
                    }}
                    style={{ ...styles.textFieldWrapper, ...CommonStyles.rowAlignCenter }}
                >
                    <Text numberOfLines={1} style={{ ...selectedServiceTypes.length !== 0 ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }, flex: 1 }}>
                        {selectedServiceTypes.length !== 0 ? selectedServiceTypes.map(itm => itm.service).join(',') : 'Select Service Type'}
                    </Text>
                    <Ionicons
                        name={'caret-down-outline'}
                        color={Colors.blackColor}
                        size={18}
                        style={{ marginLeft: Sizes.fixPadding }}
                    />
                </TouchableOpacity>
            </View>
        )
    }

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
                        setSelectTime(finalTime);
                        setShowFromTimer(false);
                    }}
                    locale='en'
                    use24HourClock={false}
                    inputFontSize={45}
                />
            </PaperProvider>
        )
    }

    function timeInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Select Time
                </Text>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { setShowFromTimer(true) }}
                    style={{ ...styles.textFieldWrapper, ...CommonStyles.rowAlignCenter }}
                >
                    <Text style={{ ...selectTime ? { ...Fonts.blackColor15Medium } : { ...Fonts.grayColor15Medium }, flex: 1 }}>
                        {selectTime ? selectTime : 'Select Time'}
                    </Text>
                    <Ionicons
                        name={'caret-down-outline'}
                        color={Colors.blackColor}
                        size={18}
                    />
                </TouchableOpacity>
                {timePicker()}
            </View>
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
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, }}>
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

    function serviceView() {
        return (
            <View style={styles.optionBox}>
                <Image
                    source={require('../../assets/images/authBg.png')}
                    style={styles.optionBgImage}
                />
                <View style={styles.optionBoxOverlay}>
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16SemiBold, margin: Sizes.fixPadding + 5.0 }}>
                        {service.option}
                    </Text>
                    <Image
                        source={service.image}
                        style={{ width: screenWidth / 5.0, height: screenWidth / 5.0, }}
                    />
                </View>
            </View>
        )
    }
}

export default ServiceDetailScreen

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
    sheetSmallButton: {
        flex: 1,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.center,
        ...CommonStyles.shadow,
        padding: Sizes.fixPadding + 4.0,
        marginHorizontal: Sizes.fixPadding
    },
    descriptionField: {
        ...Fonts.blackColor15Medium,
        paddingTop: 0,
        paddingBottom: 0,
        height: 100
    },
});