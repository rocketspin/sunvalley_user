import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors, Fonts, Sizes, CommonStyles } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { TabView, SceneMap } from 'react-native-tab-view';
import { useNavigation } from 'expo-router'

const personalComplaintsList = [
    {
        type: 'Plumbing',
        raisedBy: 'Perry Piterson',
        raisedDateAndTime: '16 Dec 2024 (03:30 PM)',
        complaint: 'Valve is not working.',
        isResolved: false,
    },
    {
        type: 'Electricity',
        raisedBy: 'Jerry Johnson',
        raisedDateAndTime: '25 Dec 2024 (04:30 PM)',
        complaint: 'Power fluctuate sometimes.',
        isResolved: true,
    },
];

const communityComplaintsList = [
    {
        type: 'Plumbing',
        raisedBy: 'Perry Piterson',
        raisedDateAndTime: '16 Dec 2024 (03:30 PM)',
        complaint: 'Valve is not working.',
        isResolved: false,
    },
    {
        type: 'Parking',
        raisedBy: 'Jerry Johnson',
        raisedDateAndTime: '25 Dec 2024 (04:30 PM)',
        complaint: 'Water leakage in parking area.',
        isResolved: true,
    },
    {
        type: 'Electricity',
        raisedBy: 'Mihir Jain',
        raisedDateAndTime: '25 Dec 2024 (04:30 PM)',
        complaint: 'Some cable issue raised.',
        isResolved: true,
    },
];

const HelpDeskScreen = () => {

    const navigation = useNavigation();

    const tab = ['Personal', 'Community'];

    const [index, setIndex] = useState(0);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Help Desk'} />
                {tabViewInfo()}
            </View>
            {raiseNewComplaintButton()}
        </View>
    )

    function raiseNewComplaintButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.push('raiseComplaint/raiseComplaintScreen') }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Raise New Complaint
                </Text>
            </TouchableOpacity>
        )
    }

    function complaints({ data }) {
        const renderItem = ({ item }) => (
            <View style={styles.complaintWrapper}>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        {item.type}
                    </Text>
                    <Text style={item.isResolved ? { ...Fonts.primaryColor14SemiBold } : { ...Fonts.greenColor14SemiBold }}>
                        {item.isResolved ? 'Resolved' : 'New'}
                    </Text>
                </View>
                <View style={{ marginTop: Sizes.fixPadding }}>
                    <Text style={{ ...Fonts.grayColor14Medium }}>
                        Raised By : {item.raisedBy}
                    </Text>
                    <Text style={{ ...Fonts.grayColor14Medium, marginVertical: Sizes.fixPadding - 5.0 }}>
                        Raised Date : {item.raisedDateAndTime}
                    </Text>
                    <Text style={{ ...Fonts.grayColor14Medium }}>
                        {item.complaint}
                    </Text>
                </View>
            </View>
        )
        return (
            <FlatList
                data={data}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5, }}
            />
        )
    }

    function tabView(props) {
        return (
            <View style={styles.tabWrapper}>
                {
                    tab.map((item, innerIndex) => (
                        <TouchableOpacity
                            key={`${innerIndex}`}
                            activeOpacity={0.8}
                            onPress={() => { setIndex(innerIndex) }}
                            style={{ flex: 1, ...CommonStyles.center, padding: Sizes.fixPadding + 5.0 }}
                        >
                            <Text style={{ ...Fonts.primaryColor16Bold, opacity: index == innerIndex ? 1 : 0.5 }}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
        )
    }

    function tabViewInfo() {

        const renderScene = SceneMap({
            first: () => complaints({ data: personalComplaintsList }),
            second: () => complaints({ data: communityComplaintsList }),
        });

        const routes = [
            { key: 'first', title: 'Personal' },
            { key: 'second', title: 'Community' },
        ];

        return (
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                renderTabBar={(props) => tabView(props)}
            />
        )
    }
}

export default HelpDeskScreen

const styles = StyleSheet.create({
    tabWrapper: {
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.rowAlignCenter,
        marginTop: Sizes.fixPadding * 2.5
    },
    complaintWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5,
        padding: Sizes.fixPadding + 5.0
    }
})