import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'
import { TabView, SceneMap } from 'react-native-tab-view';

const tab = ['Member', 'Admin', 'Committee'];

const membersList = [
    {
        block: 'A',
        members: [
            {
                image: require('../../assets/images/users/user2.png'),
                name: 'Lely Piterson',
                flat: 'A-101',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user3.png'),
                name: 'Guy Hawkins',
                flat: 'A-102',
                type: 'Tenant',
            },
            {
                image: require('../../assets/images/users/user4.png'),
                name: 'Robert Fox',
                flat: 'A-103',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user5.png'),
                name: 'Leslie Alexander',
                flat: 'A-104',
                type: 'Owner',
            },
        ],
    },
    {
        block: 'B',
        members: [
            {
                image: require('../../assets/images/users/user6.png'),
                name: 'Perry Piterson',
                flat: 'B-101',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user7.png'),
                name: 'John Ely',
                flat: 'B-102',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user8.png'),
                name: 'Wade Warren',
                flat: 'B-103',
                type: 'Tenant',
            },
            {
                image: require('../../assets/images/users/user9.png'),
                name: 'Smiti Buffer',
                flat: 'B-104',
                type: 'Owner',
            },
        ],
    },
    {
        block: 'C',
        members: [
            {
                image: require('../../assets/images/users/user10.png'),
                name: 'Jelly Fisher',
                flat: 'C-101',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user11.png'),
                name: 'Ketain Marrio',
                flat: 'C-102',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user12.png'),
                name: 'John Emrahim',
                flat: 'C-103',
                type: 'Owner',
            },
            {
                image: require('../../assets/images/users/user13.png'),
                name: 'Priti Kanada',
                flat: 'C-104',
                type: 'Owner',
            },
        ],
    }
];

const adminsList = [
    {
        image: require('../../assets/images/users/user6.png'),
        name: 'Perry Pitersonn',
        flat: 'B-101',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user7.png'),
        name: 'John Ely',
        flat: 'B-102',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user8.png'),
        name: 'Wade Warren',
        flat: 'B-103',
        type: 'Tenant',
    },
    {
        image: require('../../assets/images/users/user9.png'),
        name: 'Smiti Buffer',
        flat: 'B-104',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user10.png'),
        name: 'Jelly Fisher',
        flat: 'C-101',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user11.png'),
        name: 'Ketain Marrio',
        flat: 'C-102',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user12.png'),
        name: 'John Emrahim',
        flat: 'C-103',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user13.png'),
        name: 'Priti Kanada',
        flat: 'C-104',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user3.png'),
        name: 'Guy Hawkins',
        flat: 'A-102',
        type: 'Tenant',
    },
];

const committeeList = [
    {
        image: require('../../assets/images/users/user2.png'),
        name: 'Lely Piterson',
        flat: 'A-101',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user6.png'),
        name: 'Perry Pitersonn',
        flat: 'B-101',
        type: 'Owner',
    },
    {
        image: require('../../assets/images/users/user12.png'),
        name: 'John Emrahim',
        flat: 'C-103',
        type: 'Owner',
    },
];

const MembersScreen = () => {

    const navigation = useNavigation();

    const [index, setIndex] = useState(0);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                {headerWithTab()}
                {tabViewInfo()}
            </View>
        </View>
    )

    function tabViewInfo() {
        const routes = [
            { key: 'first', title: 'Member' },
            { key: 'second', title: 'Admin' },
            { key: 'third', title: 'Committee' },
        ];

        const renderScene = SceneMap({
            first: Members,
            second: Admins,
            third: Committees,
        });

        return (
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                renderTabBar={(props) => customTab(props)}
            />
        )
    }

    function customTab(props) {
        return (
            <View style={styles.tabWrapper}>
                {
                    tab.map((item, innerIndex) => (
                        <TouchableOpacity
                            key={`${innerIndex}`}
                            activeOpacity={0.8}
                            onPress={() => { setIndex(innerIndex) }}
                            style={{
                                flex: 1,
                                alignItems: innerIndex == 1 ? 'center' : innerIndex == 2 ? 'flex-end' : 'flex-start'
                            }}
                        >
                            <Text numberOfLines={1} style={{ ...Fonts.whiteColor16SemiBold, opacity: index == innerIndex ? 1 : 0.6 }}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
        )
    }

    function headerWithTab() {
        return (
            <View style={{ backgroundColor: Colors.primaryColor, padding: Sizes.fixPadding * 2.0 }}>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <MaterialIcons
                        name='keyboard-backspace'
                        color={Colors.whiteColor}
                        size={26}
                        onPress={() => { navigation.pop() }}
                    />
                    <Text style={{ ...Fonts.whiteColor18Bold, flex: 1, marginLeft: Sizes.fixPadding + 5.0 }}>
                        Members
                    </Text>
                </View>
            </View>
        )
    }
}

export default MembersScreen;

const Committees = () => {
    const navigation = useNavigation();

    const renderItem = ({ item }) => (
        <View style={styles.cardView} >
            <Image
                source={item.image}
                style={styles.userImageStyle}
            />
            <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                    {item.name}
                </Text>
                <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                    {item.flat} ({item.type})
                </Text>
            </View>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => { navigation.push('calling/callingScreen') }}
            >
                <Image
                    source={require('../../assets/images/icons/call.png')}
                    style={styles.callMessageIcon}
                />
            </TouchableOpacity>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => { navigation.push('message/messageScreen') }}
            >
                <Image
                    source={require('../../assets/images/icons/message.png')}
                    style={{ ...styles.callMessageIcon, marginLeft: Sizes.fixPadding + 5.0 }}
                />
            </TouchableOpacity>
        </View>
    )

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={committeeList}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        </View>
    )
}

const Admins = () => {
    const navigation = useNavigation();

    const renderItem = ({ item }) => (
        <View style={styles.cardView} >
            <Image
                source={item.image}
                style={styles.userImageStyle}
            />
            <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                    {item.name}
                </Text>
                <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                    {item.flat} ({item.type})
                </Text>
            </View>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => { navigation.push('calling/callingScreen') }}
            >
                <Image
                    source={require('../../assets/images/icons/call.png')}
                    style={styles.callMessageIcon}
                />
            </TouchableOpacity>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => { navigation.push('message/messageScreen') }}
            >
                <Image
                    source={require('../../assets/images/icons/message.png')}
                    style={{ ...styles.callMessageIcon, marginLeft: Sizes.fixPadding + 5.0 }}
                />
            </TouchableOpacity>
        </View>
    )

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={adminsList}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        </View>
    )
}

const Members = () => {
    const navigation = useNavigation();

    const renderItem = ({ item }) => (
        <View>
            <View style={{ backgroundColor: Colors.lightPrimaryColor, marginBottom: Sizes.fixPadding * 2.5, padding: Sizes.fixPadding + 5.0 }}>
                <Text style={{ ...Fonts.primaryColor16Bold }}>
                    Block - {item.block}
                </Text>
            </View>
            {
                item.members.map((innerItem, innderIndex) => (
                    <View
                        key={`${innderIndex}`}
                        style={styles.cardView}
                    >
                        <Image
                            source={innerItem.image}
                            style={styles.userImageStyle}
                        />
                        <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                            <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                                {innerItem.name}
                            </Text>
                            <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                                {innerItem.flat} ({innerItem.type})
                            </Text>
                        </View>
                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() => { navigation.push('calling/callingScreen') }}
                        >
                            <Image
                                source={require('../../assets/images/icons/call.png')}
                                style={styles.callMessageIcon}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() => { navigation.push('message/messageScreen') }}
                        >
                            <Image
                                source={require('../../assets/images/icons/message.png')}
                                style={{ ...styles.callMessageIcon, marginLeft: Sizes.fixPadding + 5.0 }}
                            />
                        </TouchableOpacity>
                    </View>
                ))
            }
        </View>
    )
    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={membersList}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    tabWrapper: {
        backgroundColor: Colors.primaryColor,
        ...CommonStyles.rowAlignCenter,
        paddingBottom: Sizes.fixPadding * 2.0,
        borderBottomLeftRadius: Sizes.fixPadding * 2.0,
        borderBottomRightRadius: Sizes.fixPadding * 2.0,
        paddingHorizontal: Sizes.fixPadding * 2.5,
    },
    userImageStyle: {
        width: 50,
        height: 50,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        backgroundColor: Colors.whiteColor
    },
    callMessageIcon: {
        width: 24.0,
        height: 24.0,
        resizeMode: 'contain'
    },
    cardView: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5,
        ...CommonStyles.rowAlignCenter
    }
})