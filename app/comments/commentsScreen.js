import { FlatList, StyleSheet, Text, View, Image, TextInput, KeyboardAvoidingView, Platform, Keyboard } from 'react-native'
import React, { useState, useRef } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

const commentsList = [
    {
        id: '1',
        userImage: require('../../assets/images/users/user2.png'),
        userName: 'Lely Piterson',
        flat: 'A-102',
        time: '2 min ago',
        comment: 'Impressive photography skill, By god\'s grace you take awesome shots, you\'re doing really great etc...',
        likeCount: 25,
        isLike: true,
    },
    {
        id: '2',
        userImage: require('../../assets/images/users/user11.png'),
        userName: 'Emili Willimson',
        flat: 'C-504',
        time: '01:05 PM',
        comment: 'Wonderful place, nature at its best, gonna add this place in my tbt (to be travel) list.',
        likeCount: 20,
        isLike: false,
    },
    {
        id: '3',
        userImage: require('../../assets/images/users/user21.png'),
        userName: 'George Smith',
        flat: 'C-335',
        time: '05:05 PM',
        comment: 'Your style and caption matches perfectly, you\'re really creative or you can say your ideas and implementation are just perfect.',
        likeCount: 10,
        isLike: false,
    },
    {
        id: '4',
        userImage: require('../../assets/images/users/user18.png'),
        userName: 'Devon Lane',
        flat: 'B-504',
        time: '1d ago',
        comment: 'Goodness, you truly have an approach to making the camera love you. Such a characteristic delight!',
        likeCount: 50,
        isLike: true,
    },
    {
        id: '5',
        userImage: require('../../assets/images/users/user22.png'),
        userName: 'Lely Piterson',
        flat: 'D-104',
        time: '2d ago',
        comment: 'Wonderful place, nature at its best, gonna add this place in my tbt (to be travel) list.',
        likeCount: 12,
        isLike: false,
    },
    {
        id: '6',
        userImage: require('../../assets/images/users/user20.png'),
        userName: 'Ralph Edward',
        flat: 'B-102',
        time: '2d ago',
        comment: 'Love seeing your undertakings — this seems to be an astonishing encounter!',
        likeCount: 10,
        isLike: false,
    },
];

const CommentsScreen = () => {

    const fieldRef = useRef();

    const [comments, setComments] = useState(commentsList);
    const [commentMsg, setCommentMsg] = useState("");

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS == 'ios' ? 'height' : null}
            style={{ flex: 1, backgroundColor: Colors.whiteColor }}
        >
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header='Comments' />
                {commentsInfo()}
            </View>
            {typeComment()}
        </KeyboardAvoidingView>
    )

    function typeComment() {
        return (
            <View style={styles.commentFieldBox}>
                <TextInput
                    ref={fieldRef}
                    placeholder='Write your comment'
                    style={styles.commentField}
                    placeholderTextColor={Colors.whiteColor}
                    cursorColor={Colors.whiteColor}
                    selectionColor={Colors.whiteColor}
                    value={commentMsg}
                    onChangeText={setCommentMsg}
                    numberOfLines={1}
                />
                <MaterialIcons
                    name="send"
                    size={24}
                    color={Colors.whiteColor}
                    onPress={() => { fieldRef.current.clear(); Keyboard.dismiss() }}
                />
            </View>
        )
    }

    function updateComments({ id }) {
        const newList = comments.map((item) => {
            if (item.id == id) {
                return { ...item, isLike: !item.isLike, likeCount: item.isLike ? item.likeCount - 1 : item.likeCount + 1 }
            }
            else {
                return item;
            }
        })
        setComments(newList);
    }

    function commentsInfo() {
        const renderItem = ({ item }) => (
            <View style={styles.commentWrapper}>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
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
                            {item.flat}
                        </Text>
                    </View>
                </View>
                <Text style={{ lineHeight: 18.0, ...Fonts.grayColor14Medium, marginVertical: Sizes.fixPadding }}>
                    {item.comment}
                </Text>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <MaterialIcons
                        name='thumb-up'
                        color={item.isLike ? Colors.primaryColor : Colors.grayColor}
                        size={17}
                        onPress={() => { updateComments({ id: item.id }) }}
                    />
                    <Text style={{ ...Fonts.grayColor14Medium, marginLeft: Sizes.fixPadding - 5.0 }}>
                        {item.likeCount}
                    </Text>
                </View>
            </View>
        )
        return (
            <FlatList
                data={comments}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }
}

export default CommentsScreen

const styles = StyleSheet.create({
    userImageStyle: {
        width: 50.0,
        height: 50.0,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow
    },
    commentWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    },
    commentFieldBox: {
        backgroundColor: Colors.primaryColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        ...CommonStyles.rowAlignCenter,
        margin: Sizes.fixPadding * 2.0,
        padding: Sizes.fixPadding + 5.0,
    },
    commentField: {
        ...Fonts.whiteColor14Medium,
        flex: 1,
        marginRight: Sizes.fixPadding,
        paddingTop: 0,
        paddingBottom: 0,
    }
})