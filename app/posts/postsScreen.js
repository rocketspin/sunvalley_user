import { FlatList, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from 'expo-router';
import { Colors, CommonStyles, Sizes, Fonts } from '../../constants/styles';
import MyStatusBar from '../../components/myStatusBar';
import { Header } from '../../components/header';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const postsList = [
    {
        id: '1',
        userName: 'Aliean Mask',
        flat: 'A-101',
        time: '2 min ago',
        postDescription: 'Cheers to the nights we\'ll never forget and the friends we\'ll always remember.',
        postImage: require('../../assets/images/post/post1.png'),
        commentCount: 21,
        likeCount: 12,
        isLike: true,
    },
    {
        id: '2',
        userName: 'Perry Piterson',
        flat: 'B-101',
        time: '5 min ago',
        postDescription: 'Partying with the best crew, creating memories that will last a lifetime.',
        postImage: require('../../assets/images/post/post2.png'),
        commentCount: 20,
        likeCount: 10,
        isLike: true,
    },
    {
        id: '3',
        userName: 'Grilison joshep',
        flat: 'C-101',
        time: '5 min ago',
        postDescription: 'Good times and crazy friends make the best memories. Here’s to many more!',
        postImage: require('../../assets/images/post/post3.png'),
        commentCount: 20,
        likeCount: 10,
        isLike: true,
    },
    {
        id: '4',
        userName: 'Crystal Disoja',
        flat: 'D-101',
        time: '5 min ago',
        postDescription: 'Toast to good times and refreshing drinks on the poolside. Cheers!',
        postImage: require('../../assets/images/post/post4.png'),
        commentCount: 15,
        likeCount: 5,
        isLike: true,
    },
];

const PostsScreen = () => {

    const navigation = useNavigation();
    const [posts, setPosts] = useState(postsList);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Posts'} />
                {posts.length !== 0 ? postsInfo() : noPostInfo()}
            </View>
            {createPostButton()}
        </View>
    )

    function createPostButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.99}
                onPress={() => { navigation.push('createPost/createPostScreen') }}
                style={styles.createPostButton}
            >
                <MaterialIcons
                    name='add'
                    color={Colors.whiteColor}
                    size={50}
                />
            </TouchableOpacity>
        )
    }

    function noPostInfo() {
        return (
            <View style={{ flex: 1, ...CommonStyles.center, marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <View style={styles.noPostIconWrapper}>
                    <MaterialCommunityIcons
                        name='post'
                        color={Colors.primaryColor}
                        size={50}
                    />
                </View>
                <Text style={{ ...Fonts.grayColor16SemiBold, marginTop: Sizes.fixPadding * 2.0 }}>
                    No Any Posts Available
                </Text>
            </View>
        )
    }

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

    function postsInfo() {
        const renderItem = ({ item }) => (
            <View style={styles.postWrapper}>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <Image
                        source={require('../../assets/images/users/user1.png')}
                        style={{ ...styles.userImageStyle }}
                    />
                    <View style={{ flex: 1, marginLeft: Sizes.fixPadding }}>
                        <View style={{ ...CommonStyles.rowAlignCenter }}>
                            <Text numberOfLines={1} style={{ ...Fonts.blackColor16Medium, flex: 1 }}>
                                {item.userName}
                            </Text>
                            <MaterialCommunityIcons
                                name='trash-can'
                                color={Colors.redColor}
                                size={22}
                                onPress={() => { setPosts(posts.filter((i) => i.id !== item.id)) }}
                            />
                        </View>

                        <View style={{ ...CommonStyles.rowAlignCenter, marginTop: Sizes.fixPadding - 5.0 }}>
                            <Text numberOfLines={1} style={{ ...Fonts.grayColor14Medium, flex: 1 }}>
                                {item.flat}
                            </Text>
                            <Text style={{ ...Fonts.grayColor14Medium }}>
                                {item.time}
                            </Text>
                        </View>
                    </View>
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
            <View style={{ flex: 1 }}>
                <FlatList
                    data={posts}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5, paddingBottom: Sizes.fixPadding * 7.0 }}
                />
            </View>
        )
    }
}

export default PostsScreen

const styles = StyleSheet.create({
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
    noPostIconWrapper: {
        width: 100.0,
        height: 100.0,
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.center
    },
    createPostButton: {
        width: 70.0,
        height: 70.0,
        borderRadius: 35.0,
        backgroundColor: Colors.primaryColor,
        shadowColor: Colors.primaryColor,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        elevation: 5.0,
        ...CommonStyles.center,
        position: 'absolute',
        bottom: 20,
        right: 20,
        zIndex: 1
    }
})