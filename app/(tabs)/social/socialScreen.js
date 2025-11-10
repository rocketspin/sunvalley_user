import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, Sizes, Fonts, CommonStyles } from '../../../constants/styles'
import { useNavigation } from 'expo-router';
import { SceneMap, TabView } from 'react-native-tab-view';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const postsList = [
    {
        id: '1',
        userImage: require('../../../assets/images/users/user1.png'),
        userName: 'Aliean Mask',
        flat: 'A-101',
        time: '2 min ago',
        postDescription: 'Cheers to the nights we\'ll never forget and the friends we\'ll always remember.',
        postImage: require('../../../assets/images/post/post1.png'),
        commentCount: 21,
        likeCount: 12,
        isLike: false,
    },
    {
        id: '2',
        userImage: require('../../../assets/images/users/user10.png'),
        userName: 'Perry Piterson',
        flat: 'B-101',
        time: '5 min ago',
        postDescription: 'Partying with the best crew, creating memories that will last a lifetime.',
        postImage: require('../../../assets/images/post/post2.png'),
        commentCount: 20,
        likeCount: 10,
        isLike: false,
    },
    {
        id: '3',
        userImage: require('../../../assets/images/users/user16.png'),
        userName: 'Grilison joshep',
        flat: 'C-101',
        time: '5 min ago',
        postDescription: 'Good times and crazy friends make the best memories. Here’s to many more!',
        postImage: require('../../../assets/images/post/post3.png'),
        commentCount: 20,
        likeCount: 10,
        isLike: false,
    },
    {
        id: '4',
        userImage: require('../../../assets/images/users/user6.png'),
        userName: 'Crystal Disoja',
        flat: 'D-101',
        time: '5 min ago',
        postDescription: 'Toast to good times and refreshing drinks on the poolside. Cheers!',
        postImage: require('../../../assets/images/post/post4.png'),
        commentCount: 15,
        likeCount: 5,
        isLike: false,
    },
];

const chatsList = [
    {
        id: '1',
        userImage: require('../../../assets/images/users/user2.png'),
        userName: 'Lely Piterson',
        lastMessage: 'I will send updated design.',
        time: '05:05 PM',
    },
    {
        id: '2',
        userImage: require('../../../assets/images/users/user6.png'),
        userName: 'Samantha Smith',
        lastMessage: 'Yes, I got an approval of flow.',
        time: '02:05 PM',
    },
    {
        id: '3',
        userImage: require('../../../assets/images/users/user19.png'),
        userName: 'Emili Willimson',
        lastMessage: 'Development is in process.',
        time: '01:05 PM',
    },
    {
        id: '4',
        userImage: require('../../../assets/images/users/user20.png'),
        userName: 'George Taylor',
        lastMessage: 'Good Morning...',
        time: '05:05 AM',
    },
    {
        id: '5',
        userImage: require('../../../assets/images/users/user21.png'),
        userName: 'Ralph Edward',
        lastMessage: 'Good night...',
        time: '1d ago',
    },
    {
        id: '6',
        userImage: require('../../../assets/images/users/user22.png'),
        userName: 'Devon Lane',
        lastMessage: 'Call me later please.',
        time: '1d ago',
    },
    {
        id: '7',
        userImage: require('../../../assets/images/users/user11.png'),
        userName: 'Lely Piterson',
        lastMessage: 'I am currently little busy.',
        time: '2d ago',
    },
];

const SocialScreen = () => {

    const tab = ['Posts', 'Chats'];

    const [index, setIndex] = useState(0);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            {header()}
            {tabViewInfo()}
        </View>
    )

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
            first: () => <Posts />,
            second: () => <Chats />,
        });

        const routes = [
            { key: 'first', title: 'Posts' },
            { key: 'second', title: 'Chats' },
        ];

        return (
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                renderTabBar={tabView}
            />
        )
    }

    function header() {
        return (
            <View style={styles.headerWrapper}>
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Social Connections
                </Text>
            </View>
        )
    }
}

export default SocialScreen;

const Chats = () => {

    const navigation = useNavigation();

    const renderItem = ({ item }) => (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => { navigation.push('message/messageScreen') }}
            style={styles.chatWrapper}
        >
            <Image
                source={item.userImage}
                style={styles.userImageStyle}
            />
            <View style={{ flex: 1, marginLeft: Sizes.fixPadding }}>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1, marginRight: Sizes.fixPadding }}>
                        {item.userName}
                    </Text>
                    <Text style={{ ...Fonts.grayColor14Medium }}>
                        {item.time}
                    </Text>
                </View>
                <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                    {item.lastMessage}
                </Text>
            </View>
        </TouchableOpacity>
    )

    return (
        <FlatList
            data={chatsList}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
        />
    )
}

const Posts = () => {

    const navigation = useNavigation();

    const [posts, setPosts] = useState(postsList);

    function updatePostLikes({ id }) {
        const newList = posts.map((item) => {
            if (item.id == id) {
                return { ...item, isLike: !item.isLike, likeCount: item.isLike ? item.likeCount - 1 : item.likeCount + 1 }
            }
            else {
                return item;
            }
        })
        setPosts(newList);
    }

    const renderItem = ({ item }) => (
        <View style={styles.postWrapper}>
            <View style={{ ...CommonStyles.rowAlignCenter }}>
                <Image
                    source={item.userImage}
                    style={{ ...styles.userImageStyle }}
                />
                <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                    <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium }}>
                        {item.userName}
                    </Text>
                    <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                        {item.flat}
                    </Text>
                </View>
                <Text style={{ ...Fonts.grayColor14Medium }}>
                    {item.time}
                </Text>
            </View>
            <Text style={{ ...Fonts.blackColor13Medium, marginVertical: Sizes.fixPadding + 3.0, lineHeight: 20 }}>
                {item.postDescription}
            </Text>
            <Image
                source={item.postImage}
                style={styles.postImageStyle}
            />
            <View style={{ ...CommonStyles.rowAlignCenter, justifyContent: 'space-between', marginTop: Sizes.fixPadding + 5.0 }}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { navigation.push('comments/commentsScreen') }}
                    style={{ ...CommonStyles.rowAlignCenter }}
                >
                    <MaterialIcons
                        name='comment'
                        color={Colors.grayColor}
                        size={20}
                    />
                    <Text style={{ ...Fonts.grayColor13SemiBold, marginLeft: Sizes.fixPadding }}>
                        {item.commentCount} Comments
                    </Text>
                </TouchableOpacity>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <MaterialIcons
                        name='thumb-up'
                        color={item.isLike ? Colors.primaryColor : Colors.grayColor}
                        size={20}
                        onPress={() => { updatePostLikes({ id: item.id }) }}
                    />
                    <Text style={{ ...Fonts.grayColor13SemiBold, marginLeft: Sizes.fixPadding }}>
                        {item.likeCount.toString().length == 1 ? `0${item.likeCount}` : item.likeCount} Likes
                    </Text>
                </View>
            </View>
        </View>
    )

    return (
        <FlatList
            data={posts}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
        />
    )
}

const styles = StyleSheet.create({
    headerWrapper: {
        backgroundColor: Colors.primaryColor,
        borderBottomLeftRadius: Sizes.fixPadding * 2.0,
        borderBottomRightRadius: Sizes.fixPadding * 2.0,
        padding: Sizes.fixPadding * 2.0
    },
    tabWrapper: {
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.rowAlignCenter,
        marginTop: Sizes.fixPadding * 2.5
    },
    postImageStyle: {
        height: 150.0,
        width: '100%',
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow
    },
    postWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5,
        padding: Sizes.fixPadding + 5.0
    },
    userImageStyle: {
        width: 50.0,
        height: 50.0,
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow
    },
    chatWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        padding: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5,
        ...CommonStyles.rowAlignCenter
    }
})