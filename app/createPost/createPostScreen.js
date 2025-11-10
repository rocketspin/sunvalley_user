import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'

const CreatePostScreen = () => {

    const navigation = useNavigation();

    const [description, setDescription] = useState('');
    const [showPhotoOptionSheet, setShowPhotoOptionSheet] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Create Post'} />
                <ScrollView automaticallyAdjustKeyboardInsets={true} showsVerticalScrollIndicator={false}>
                    {postImageInfo()}
                    {postDescriptionInfo()}
                </ScrollView>
            </View>
            {postNowButton()}
            {addPhotoSheet()}
        </View>
    )

    function addPhotoSheet() {
        return (
            <Modal
                animationType="slide"
                transparent={true}
                visible={showPhotoOptionSheet}
                onRequestClose={() => { setShowPhotoOptionSheet(false) }}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => { setShowPhotoOptionSheet(false) }}
                    style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                    <View style={{ justifyContent: "flex-end", flex: 1 }}>
                        <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => { }}
                            style={styles.optionSheetStyle}
                        >
                            <Text style={{ textAlign: 'center', ...Fonts.blackColor16SemiBold, margin: Sizes.fixPadding * 2.5 }}>
                                Upload Photo
                            </Text>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => { setShowPhotoOptionSheet(false) }}
                                style={{ ...CommonStyles.rowAlignCenter, alignSelf: 'flex-start', marginHorizontal: Sizes.fixPadding * 2.0 }}
                            >
                                <View style={styles.photoOptionIconWrapper}>
                                    <MaterialIcons
                                        name='camera-alt'
                                        color={Colors.primaryColor}
                                        size={24}
                                    />
                                </View>
                                <Text style={{ ...Fonts.blackColor16Medium, marginLeft: Sizes.fixPadding }}>
                                    Camera
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => { setShowPhotoOptionSheet(false) }}
                                style={{ ...CommonStyles.rowAlignCenter, alignSelf: 'flex-start', margin: Sizes.fixPadding * 2.0 }}
                            >
                                <View style={styles.photoOptionIconWrapper}>
                                    <MaterialIcons
                                        name='insert-photo'
                                        color={Colors.primaryColor}
                                        size={24}
                                    />
                                </View>
                                <Text style={{ ...Fonts.blackColor16Medium, marginLeft: Sizes.fixPadding }}>
                                    Gallery
                                </Text>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        )
    }

    function postNowButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => { navigation.pop() }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Post Now
                </Text>
            </TouchableOpacity>
        )
    }

    function postDescriptionInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginBottom: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Post Description
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter brief description of your post'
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

    function postImageInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Post
                </Text>
                <View style={styles.postImageWrapper}>
                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => { setShowPhotoOptionSheet(true) }}
                        style={styles.addPhotoIconBox}
                    >
                        <MaterialIcons
                            name='add-a-photo'
                            size={40}
                            color={Colors.primaryColor}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
}

export default CreatePostScreen

const styles = StyleSheet.create({
    postImageWrapper: {
        marginTop: Sizes.fixPadding,
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        ...CommonStyles.center,
        padding: Sizes.fixPadding * 2.5
    },
    addPhotoIconBox: {
        width: 100.0,
        height: 100.0,
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.center
    },
    descriptionField: {
        ...Fonts.blackColor15Medium,
        paddingTop: 0,
        paddingBottom: 0,
        height: 120
    },
    textFieldWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginTop: Sizes.fixPadding
    },
    optionSheetStyle: {
        backgroundColor: Colors.whiteColor,
        borderTopLeftRadius: Sizes.fixPadding * 2.0,
        borderTopRightRadius: Sizes.fixPadding * 2.0,
        paddingBottom: Sizes.fixPadding - 5.0
    },
    photoOptionIconWrapper: {
        width: 50.0,
        height: 50.0,
        borderRadius: 25.0,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        ...CommonStyles.center
    },
})