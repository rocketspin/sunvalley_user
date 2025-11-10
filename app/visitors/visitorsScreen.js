import { StyleSheet, Text, View, TouchableOpacity, FlatList, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { TabView, SceneMap } from 'react-native-tab-view';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CommonToast } from '../../components/commonToast'
import Toast from 'react-native-toast-message'
import { useNavigation } from 'expo-router'

const todayVisitors = [
    {
        id: '1',
        image: require('../../assets/images/users/user1.png'),
        type: 'Maid',
        name: 'Jenny Wilsom',
        dateAndTime: '16 Dec, 03:03 PM',
        status: 'inside',
    },
    {
        id: '2',
        image: require('../../assets/images/users/user6.png'),
        type: 'Guest',
        name: 'Emili Willsom',
        dateAndTime: '16 Dec, 03:03 PM',
        status: 'booked',
    },
    {
        id: '3',
        image: require('../../assets/images/users/user14.png'),
        type: 'Cab',
        name: 'Uber 2250',
        dateAndTime: '16 Dec, 03:03 PM',
        status: 'approved',
    },
    {
        id: '4',
        image: require('../../assets/images/users/user15.png'),
        name: 'Appliances Repair',
        dateAndTime: '16 Dec, 03:03 PM',
        status: 'inside',
    },
    {
        id: '5',
        image: require('../../assets/images/users/user16.png'),
        type: 'Maid',
        name: 'Jenny Piterson',
        dateAndTime: '16 Dec, 03:03 PM',
        status: 'booked',
    },
];

const upcomingVisitors = [
    {
        id: '1',
        image: require('../../assets/images/users/user10.png'),
        type: 'Maid',
        name: 'Jenny Wilsom',
        dateAndTime: '18 Dec, 03:03 PM',
        status: 'booked',
    },
    {
        id: '2',
        image: require('../../assets/images/users/user14.png'),
        type: 'Cab',
        name: 'Uber 2250',
        dateAndTime: '17 Dec, 03:03 PM',
        status: 'approved',
    },
    {
        id: '3',
        image: require('../../assets/images/users/user17.png'),
        type: 'Guest',
        name: 'Brooklyn Simmons',
        dateAndTime: '18 Dec, 03:03 PM',
        status: 'booked',
    },
    {
        id: '4',
        image: require('../../assets/images/users/user18.png'),
        type: 'Guest',
        name: 'Crystal Piter',
        dateAndTime: '17 Dec, 03:03 PM',
        status: 'approved',
    },
];

const VisitorsScreen = () => {

    const navigation = useNavigation();

    const [index, setIndex] = useState(0);

    const tab = ['Today', 'Upcoming'];

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header='Visitors' />
                {tabViewInfo()}
            </View>
            {preApproveVisitorButton()}
            <CommonToast />
        </View>
    )

    function preApproveVisitorButton() {
        return (
            <View style={{ margin: Sizes.fixPadding * 2.0 }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { navigation.push('preApprovedVisitors/preApprovedVisitorsScreen') }}
                    style={{ ...CommonStyles.buttonStyle, marginHorizontal: 0 }}
                >
                    <Text style={{ ...Fonts.whiteColor18Bold }}>
                        Pre Approve Visitors
                    </Text>
                </TouchableOpacity>
            </View>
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
            first: TodayVisitorsInfo,
            second: UpcomingVisitorsInfo,
        });

        const routes = [
            { key: 'first', title: 'Today' },
            { key: 'second', title: 'Upcoming' },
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

export default VisitorsScreen;

const UpcomingVisitorsInfo = () => {

    const [data, setData] = useState(upcomingVisitors);

    const onDelete = ({ id }) => {
        const newData = data.filter((item) => item.id !== id);
        setData(newData);
    }

    const renderItem = ({ item }) => (
        <UserCard item={item} onDelete={onDelete} />
    )

    return (
        <View style={{ flex: 1 }}>
            {
                data.length !== 0
                    ?
                    <FlatList
                        data={data}
                        renderItem={renderItem}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
                    />
                    :
                    <NoDataInfo />
            }
        </View>
    )
}

const TodayVisitorsInfo = () => {

    const [data, setData] = useState(todayVisitors);

    const onDelete = ({ id }) => {
        const newData = data.filter((item) => item.id !== id);
        setData(newData);
    }

    const renderItem = ({ item }) => (
        <UserCard item={item} onDelete={onDelete} />
    )

    return (
        <View style={{ flex: 1 }}>
            {
                data.length !== 0
                    ?
                    <FlatList
                        data={data}
                        renderItem={renderItem}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
                    />
                    :
                    <NoDataInfo />
            }
        </View>
    )
}

const NoDataInfo = () => {
    return (
        <View style={{ ...CommonStyles.center, flex: 1, marginHorizontal: Sizes.fixPadding * 2.0 }}>
            <View style={styles.noVisitorIconBox}>
                <Image
                    source={require('../../assets/images/icons/noVisitor.png')}
                    style={{ width: 50.0, height: 50.0, resizeMode: 'contain' }}
                />
            </View>
            <Text style={{ ...Fonts.grayColor16SemiBold, marginTop: Sizes.fixPadding * 2.0 }}>
                No Any Visitors
            </Text>
        </View>
    )
}

const UserCard = ({ item, onDelete }) => {
    const navigation = useNavigation();
    return (
        <View style={styles.visitorCard}>
            <View style={{ padding: Sizes.fixPadding + 5.0, ...CommonStyles.rowAlignCenter }}>
                <Image
                    source={item.image}
                    style={{ width: 60.0, height: 60.0, borderRadius: Sizes.fixPadding }}
                />
                <View style={{ flex: 1, marginLeft: Sizes.fixPadding }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                        {item?.type && `(${item.type}) - `}{item.name}
                    </Text>
                    <View style={{ ...CommonStyles.rowAlignCenter }}>
                        <Text numberOfLines={1} style={{ flex: 1, ...Fonts.grayColor14Medium, marginVertical: Sizes.fixPadding - 5.0 }}>
                            {item.dateAndTime}
                        </Text>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => { navigation.push('calling/callingScreen') }}
                        >
                            <Image
                                source={require('../../assets/images/icons/call.png')}
                                style={styles.callAndMessageIcon}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => { navigation.push('message/messageScreen') }}
                        >
                            <Image
                                source={require('../../assets/images/icons/message.png')}
                                style={{ marginLeft: Sizes.fixPadding, ...styles.callAndMessageIcon }}
                            />
                        </TouchableOpacity>
                    </View>
                    <Text numberOfLines={1} style={{ ...item.status == 'inside' ? { ...Fonts.redColor14SemiBold } : item.status == 'booked' ? { ...Fonts.blueColor14SemiBold } : { ...Fonts.greenColor14SemiBold } }}>
                        {item.status == 'inside' ? 'Inside' : item.status == 'booked' ? 'Service Booked' : 'Pre Approved'}
                    </Text>
                </View>
            </View>
            <View style={{ height: 2.0, backgroundColor: Colors.lightWhiteColor }} />
            <View style={{ margin: Sizes.fixPadding + 5.0, ...CommonStyles.rowAlignCenter, justifyContent: 'space-between' }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { navigation.push('gatePass/gatePassScreen') }}
                    style={{ ...CommonStyles.rowAlignCenter }}>
                    <Image
                        source={require('../../assets/images/icons/scan.png')}
                        style={{ width: 20.0, height: 20.0, resizeMode: 'contain' }}
                    />
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16SemiBold, marginLeft: Sizes.fixPadding - 5.0 }}>
                        GatePass
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                        onDelete({ id: item.id });
                        Toast.show({
                            type: 'tomatoToast',
                            text1: 'Visitor Removed Successfully...'
                        })
                    }}
                    style={{ ...CommonStyles.rowAlignCenter }}
                >
                    <MaterialCommunityIcons
                        name='trash-can'
                        color={Colors.redColor}
                        size={20}
                    />
                    <Text numberOfLines={1} style={{ ...Fonts.redColor16SemiBold, marginLeft: Sizes.fixPadding - 5.0 }}>
                        Delete
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    tabWrapper: {
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.rowAlignCenter,
        marginTop: Sizes.fixPadding * 2.5
    },
    callAndMessageIcon: {
        width: 20.0,
        height: 20.0,
        resizeMode: 'contain',
        tintColor: Colors.greenColor
    },
    visitorCard: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    },
    noVisitorIconBox: {
        width: 100.0,
        height: 100.0,
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.center
    }
})