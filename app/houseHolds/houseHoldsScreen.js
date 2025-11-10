import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, Fonts, Sizes, CommonStyles } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'
import { SceneMap, TabView } from 'react-native-tab-view'
import { SwipeListView } from "react-native-swipe-list-view";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { CommonToast } from '../../components/commonToast'

const familyMemberList = [
    {
        key: '1',
        image: require('../../assets/images/users/user21.png'),
        name: 'Ronald Richard',
        relation: 'Brother',
    },
    {
        key: '2',
        image: require('../../assets/images/users/user19.png'),
        name: 'Esther Richard',
        relation: 'Father',
    },
    {
        key: '3',
        image: require('../../assets/images/users/user6.png'),
        name: 'Jane Richard',
        relation: 'Mother',
    },
    {
        key: '4',
        image: require('../../assets/images/users/user20.png'),
        name: 'Lesllie Richard',
        relation: 'Wife',
    },
    {
        key: '5',
        image: require('../../assets/images/users/user23.png'),
        name: 'John Richard',
        relation: 'Son',
    },
    {
        id: '6',
        image: require('../../assets/images/users/user8.png'),
        name: 'Jenny Richard',
        relation: 'Daughter',
    },
];

const dailyHelperList = [
    {
        key: '1',
        image: require('../../assets/images/users/user24.png'),
        name: 'Jane Cooper',
        relation: 'Maid',
    },
    {
        key: '2',
        image: require('../../assets/images/users/user25.png'),
        name: 'Esther Howard',
        relation: 'Laundry',
    },
    {
        key: '3',
        image: require('../../assets/images/users/user26.png'),
        name: 'Jane Richard',
        relation: 'House Cleaner',
    },
    {
        key: '4',
        image: require('../../assets/images/users/user27.png'),
        name: 'Lesllie Richard',
        relation: 'Milkman',
    },
];

const vehiclesList = [
    {
        key: '1',
        image: require('../../assets/images/vehicle/vehicle1.png'),
        name: 'Toyota Corolla',
        numberAndColor: 'GJ 5 5248 (Red)',
    },
    {
        key: '2',
        image: require('../../assets/images/vehicle/vehicle2.png'),
        name: 'Nissan Kicks',
        numberAndColor: 'GJ 7 7854 (Black)',
    },
    {
        key: '3',
        image: require('../../assets/images/vehicle/vehicle3.png'),
        name: 'Activa 6G',
        numberAndColor: 'GJ 5 9564 (Gray)',
    },
];

const HouseHoldsScreen = () => {

    const navigation = useNavigation();

    const tab = ['Family', 'Daily Help', 'Vehicle'];

    const [index, setIndex] = useState(0);
    const [members, setMembers] = useState(familyMemberList);
    const [helpers, setHelpers] = useState(dailyHelperList);
    const [vehicles, setVehicles] = useState(vehiclesList);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Households'} />
                {tabViewInfo()}
            </View>
            {addButton()}
            <CommonToast />
        </View>
    )

    function addButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => {
                    index == 0 ?
                        navigation.push('addFamilyMember/addFamilyMemberScreen')
                        :
                        index == 1 ?
                            navigation.push('addHelper/addHelperScreen')
                            :
                            navigation.push('addVehicle/addVehicleScreen')
                }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    {index == 0 ? 'Add Member' : index == 1 ? 'Add Helper' : 'Add Vehicle'}
                </Text>
            </TouchableOpacity>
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
                            <Text numberOfLines={1} style={{ ...Fonts.primaryColor16Bold, opacity: index == innerIndex ? 1 : 0.5 }}>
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
            first: () => <Info data={members} setData={setMembers} noDataIcon='group' noDataText='No Any Member Available' />,
            second: () => <Info data={helpers} setData={setHelpers} noDataIcon='cleaning-services' noDataText='No Any Helper Available' />,
            third: () => <Info data={vehicles} setData={setVehicles} noDataIcon='directions-car' noDataText='No Any Vehicle Available' />,
        });

        const routes = [
            { key: 'first', title: 'Family' },
            { key: 'second', title: 'Daily Help' },
            { key: 'third', title: 'Vehicle' }
        ];

        return (
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                renderTabBar={(props) => tabView(props)}
                swipeEnabled={false}
            />
        )
    }
}

const Info = ({ data, setData, noDataIcon, noDataText }) => {

    const navigation = useNavigation();

    const closeRow = (rowMap, rowKey) => {
        if (rowMap[rowKey]) {
            rowMap[rowKey].closeRow();
        }
    };

    const renderHiddenItem = (data, rowMap) => (
        <View style={{ alignItems: "center", flex: 1 }}>
            <TouchableOpacity
                activeOpacity={0.8}
                style={{ ...styles.backDeleteContinerStyle }}
                onPress={() => deleteRow(rowMap, data.item.key)}
            >
                <MaterialCommunityIcons
                    name='trash-can'
                    color={Colors.whiteColor}
                    size={24}
                />
            </TouchableOpacity>
        </View>
    );

    const deleteRow = (rowMap, rowKey) => {
        closeRow(rowMap, rowKey);
        const newData = [...data];
        const prevIndex = data.findIndex((item) => item.key === rowKey);
        newData.splice(prevIndex, 1);
        Toast.show({
            type: 'tomatoToast',
            text1: 'Removed Successfully...'
        })
        setData(newData);
    };

    const renderItem = (data) => (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <View style={styles.memberInfoWrapper}>
                <Image
                    source={data.item.image}
                    style={styles.userImageStyle}
                />
                <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                        {data.item.name}
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                        {data.item.relation ? data.item.relation : data.item.numberAndColor}
                    </Text>
                </View>
                <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => { navigation.push('gatePass/gatePassScreen') }}
                >
                    <Image
                        source={require('../../assets/images/icons/qrCode.png')}
                        style={{ ...styles.qrCodeImageStyle }}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        data.length !== 0
            ?
            <View style={{ flex: 1 }}>
                <SwipeListView
                    data={data}
                    renderItem={renderItem}
                    renderHiddenItem={renderHiddenItem}
                    rightOpenValue={-50}
                    useNativeDriver={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
                />
            </View>
            :
            noDataInfo()
    );

    function noDataInfo() {
        return (
            <View style={{ flex: 1, ...CommonStyles.center, marginHorizontal: Sizes.fixPadding * 2.0, }}>
                <View style={styles.noMemberIconWrapper} >
                    <MaterialIcons
                        name={noDataIcon}
                        color={Colors.primaryColor}
                        size={50}
                    />
                </View>
                <Text style={{ ...Fonts.grayColor16SemiBold, marginTop: Sizes.fixPadding * 2.0, }}>
                    {noDataText}
                </Text>
            </View>
        )
    }
}

export default HouseHoldsScreen

const styles = StyleSheet.create({
    tabWrapper: {
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.rowAlignCenter,
        marginTop: Sizes.fixPadding * 2.5
    },
    backDeleteContinerStyle: {
        bottom: 0,
        justifyContent: "center",
        position: "absolute",
        top: 0,
        right: 0,
        width: 50,
        backgroundColor: Colors.redColor,
        marginBottom: Sizes.fixPadding * 2.0,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.center
    },
    memberInfoWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        ...CommonStyles.rowAlignCenter,
        padding: Sizes.fixPadding + 5.0,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    },
    qrCodeImageStyle: {
        width: 26.0,
        height: 26.0,
        resizeMode: 'contain',
        tintColor: Colors.grayColor
    },
    userImageStyle: {
        width: 50.0,
        height: 50.0,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
    },
    noMemberIconWrapper: {
        width: 100.0,
        height: 100.0,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.center,
        backgroundColor: Colors.lightPrimaryColor
    }
})