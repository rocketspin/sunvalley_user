import moment from "moment"
import { Modal, TouchableOpacity, View, Text,StyleSheet } from "react-native"
import { Colors, CommonStyles, Fonts, screenWidth, Sizes } from "../constants/styles"
import { Calendar } from "react-native-calendars"

export const CalendarView = (props) => {
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={props.showCalendar}
            onRequestClose={() => { props.setShowCalendar(false) }}
        >
            <TouchableOpacity
                activeOpacity={1}
                onPress={() => { props.setShowCalendar(false) }}
                style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
            >
                <View style={{ justifyContent: "center", flex: 1 }}>
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={() => { }}
                        style={styles.dialogStyle}
                    >
                        <Calendar
                            onDayPress={day => { props.setSelectedDate(day.dateString) }}
                            minDate={moment().format('YYYY-MM-DD')}
                            markedDates={{
                                [props.selectedDate]: { selected: true, disableTouchEvent: true, selectedDotColor: Colors.primaryColor }
                            }}
                            theme={{
                                calendarBackground: Colors.whiteColor,
                                textSectionTitleColor: Colors.grayColor,
                                selectedDayBackgroundColor: Colors.primaryColor,
                                selectedDayTextColor: Colors.whiteColor,
                                todayTextColor: Colors.primaryColor,
                                dayTextColor: Colors.blackColor,
                                textDisabledColor: Colors.lightGraycolor,
                                arrowColor: Colors.primaryColor,
                                monthTextColor: Colors.blackColor,
                                textDayFontFamily: 'Montserrat_Medium',
                                textMonthFontFamily: 'Montserrat_Medium',
                                textDayHeaderFontFamily: 'Montserrat_Medium',
                                textDayFontSize: 15,
                                textMonthFontSize: 16,
                                textDayHeaderFontSize: 13,
                            }}
                        />
                        <View style={{ margin: Sizes.fixPadding * 2.0, ...CommonStyles.rowAlignCenter, justifyContent: 'flex-end' }}>
                            <Text
                                onPress={() => { props.setShowCalendar(false) }}
                                style={{ ...Fonts.grayColor16SemiBold }}
                            >
                                Cancel
                            </Text>
                            <Text
                                onPress={() => { props.setFinalSelectedDate(props.selectedDate); props.setShowCalendar(false) }}
                                style={{ ...Fonts.primaryColor16SemiBold, marginLeft: Sizes.fixPadding * 2.0 }}
                            >
                                Ok
                            </Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Modal>
    )
}

const styles = StyleSheet.create({
     dialogStyle: {
            borderRadius: Sizes.fixPadding,
            overflow: 'hidden',
            backgroundColor: Colors.whiteColor,
            width: screenWidth - 40,
            alignSelf: 'center',
            paddingTop: Sizes.fixPadding
        },
});