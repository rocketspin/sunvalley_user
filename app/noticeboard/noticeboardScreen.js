import { FlatList, StyleSheet, Text, View, Image } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

const noticesList = [
    {
        id: '1',
        notice: 'New year gathering in the society’s hall on 1 st January 2025',
        dateAndTime: '16 Dec, 01:20 PM',
        likeCount: 25,
        disLikeCount: 1,
        isLike: true,
        isDisLike: false,
    },
    {
        id: '2',
        notice: 'Society meeting about water management in our society at Community hall tomorrow.',
        dateAndTime: '16 Dec, 01:20 PM',
        likeCount: 20,
        disLikeCount: 0,
        isLike: false,
        isDisLike: false,
    },
    {
        id: '3',
        notice: 'Increasing Society maintenance $20 from Next month due to security increment',
        dateAndTime: '16 Dec, 01:20 PM',
        likeCount: 25,
        disLikeCount: 1,
        isLike: false,
        isDisLike: false,
    },
    {
        id: '4',
        notice: 'The weather outside may be frightful, but a Christmas party is most delightful.',
        dateAndTime: '16 Dec, 01:20 PM',
        likeCount: 25,
        disLikeCount: 1,
        isLike: false,
        isDisLike: false,
    },
];

const NoticeboardScreen = () => {

    const [notices, setNotices] = useState(noticesList);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Notice Board'} />
                {noticesInfo()}
            </View>
        </View>
    )

    function changeLikeDislike({ id, type }) {
        const newList = notices.map((item) => {
            if (item.id === id) {
                if (type == 'like') {
                    if (item.isDisLike) {
                        return { ...item, disLikeCount: item.disLikeCount - 1, isDisLike: !item.isDisLike, isLike: !item.isLike, likeCount: item.likeCount + 1 }
                    }
                    else {
                        if (item.isLike) {
                            return { ...item, isLike: !item.isLike, likeCount: item.likeCount - 1 }
                        }
                        else {
                            return { ...item, isLike: !item.isLike, likeCount: item.likeCount + 1 }
                        }
                    }
                }
                if (type == 'disLike') {
                    if (item.isLike) {
                        return { ...item, isLike: !item.isLike, likeCount: item.likeCount - 1, disLikeCount: item.disLikeCount + 1, isDisLike: !item.isDisLike, }
                    }
                    else {
                        if (item.isDisLike) {
                            return { ...item, disLikeCount: item.disLikeCount - 1, isDisLike: !item.isDisLike }
                        }
                        else {
                            return { ...item, disLikeCount: item.disLikeCount + 1, isDisLike: !item.isDisLike }
                        }
                    }
                }
            }
            else {
                return item
            }
        })
        setNotices(newList);
    }

    function noticesInfo() {
        const renderItem = ({ item }) => (
            <View style={styles.noticeCard}>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <View style={styles.iconBox}>
                        <Image
                            source={require('../../assets/images/icons/megaPhone.png')}
                            style={{ width: 22.0, height: 22.0, resizeMode: 'contain' }}
                        />
                    </View>
                    <Text numberOfLines={1} style={{ ...Fonts.primaryColor16Bold, marginLeft: Sizes.fixPadding, flex: 1 }}>
                        Announcement
                    </Text>
                </View>
                <Text style={{ lineHeight: 19, ...Fonts.blackColor14Medium, marginVertical: Sizes.fixPadding }}>
                    {item.notice}
                </Text>
                <View style={{ ...CommonStyles.rowAlignCenter }}>
                    <Text numberOfLines={1} style={{ flex: 1, ...Fonts.grayColor14Medium, marginRight: Sizes.fixPadding }}>
                        {item.dateAndTime}
                    </Text>
                    <View style={{ ...CommonStyles.rowAlignCenter }}>
                        <View style={{ ...CommonStyles.rowAlignCenter }}>
                            <MaterialIcons
                                name='thumb-up'
                                color={item.isLike ? Colors.primaryColor : Colors.grayColor}
                                size={17}
                                onPress={() => { changeLikeDislike({ id: item.id, type: 'like' }) }}
                            />
                            <Text style={{ ...Fonts.grayColor14Medium, marginLeft: Sizes.fixPadding - 5.0 }}>
                                {item.likeCount.toString().length == 1 ? `0${item.likeCount}` : item.likeCount}
                            </Text>
                        </View>
                        <View style={{ ...CommonStyles.rowAlignCenter, marginLeft: Sizes.fixPadding + 5.0 }}>
                            <MaterialIcons
                                name='thumb-down'
                                color={item.isDisLike ? Colors.primaryColor : Colors.grayColor}
                                size={17}
                                onPress={() => { changeLikeDislike({ id: item.id, type: 'disLike' }) }}
                            />
                            <Text style={{ ...Fonts.grayColor14Medium, marginLeft: Sizes.fixPadding - 5.0 }}>
                                {item.disLikeCount.toString().length == 1 ? `0${item.disLikeCount}` : item.disLikeCount}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        )
        return (
            <FlatList
                data={notices}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }
}

export default NoticeboardScreen;

const styles = StyleSheet.create({
    iconBox: {
        width: 40.0,
        height: 40.0,
        backgroundColor: Colors.lightPrimaryColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.center
    },
    noticeCard: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    }
})