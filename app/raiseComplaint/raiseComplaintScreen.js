import { FlatList, Modal, ScrollView, StyleSheet, Text, Image, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import MyStatusBar from '../../components/myStatusBar'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'

const complaintPhotos = [require('../../assets/images/tapProblem.png'),];

const RaiseComplaintScreen = () => {

    const navigation = useNavigation();

    const [selectedTypeIndex, setSelectedTypeIndex] = useState(0);
    const [complaintname, setComplaintname] = useState('');
    const [description, setDescription] = useState('');
    const [showPhotoSheet, setShowPhotoSheet] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Raise Complaint'} />
                <ScrollView showsVerticalScrollIndicator={false} automaticallyAdjustKeyboardInsets={true}>
                    {complaintTypeInfo()}
                    {complaintNameInfo()}
                    {briefDescriptionInfo()}
                    {attachPhotoInfo()}
                </ScrollView>
            </View>
            {submitComplaintButton()}
            {addPhotoSheet()}
        </View>
    )

    function addPhotoSheet() {
        return (
            <Modal
                animationType="slide"
                transparent={true}
                visible={showPhotoSheet}
                onRequestClose={() => { setShowPhotoSheet(false) }}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => { setShowPhotoSheet(false) }}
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
                                onPress={() => { setShowPhotoSheet(false) }}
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
                                onPress={() => { setShowPhotoSheet(false) }}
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

    function submitComplaintButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.pop() }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Submit Complaint
                </Text>
            </TouchableOpacity>
        )
    }

    function attachPhotoInfo() {
        const renderItem = ({ item, index }) => (
            <Image
                source={item}
                style={{ ...styles.complaintPhotoStyle, marginRight: index == complaintPhotos.length - 1 ? 0 : Sizes.fixPadding + 5.0, }}
            />
        )
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginBottom: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Attach complaint photo (optional)
                </Text>
                <View style={styles.attachPhotoWrapper}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { setShowPhotoSheet(true) }}
                        style={styles.addPhotoBox}
                    >
                        <MaterialIcons
                            name='add-a-photo'
                            color={Colors.primaryColor}
                            size={24}
                        />
                    </TouchableOpacity>
                    <FlatList
                        horizontal
                        data={complaintPhotos}
                        renderItem={renderItem}
                        showsHorizontalScrollIndicator={false}
                    />
                </View>
            </View>
        )
    }

    function briefDescriptionInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Brief your complaint
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Brief your complaint '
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

    function complaintNameInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Complaint name
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Complaint Name'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={complaintname}
                        onChangeText={(text) => { setComplaintname(text) }}
                    />
                </View>
            </View>
        )
    }

    function complaintTypeInfo() {
        return (
            <View style={{ marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ marginHorizontal: Sizes.fixPadding * 2.0, ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Complaint type
                </Text>
                <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding }}>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { setSelectedTypeIndex(0) }}
                        style={{
                            backgroundColor: selectedTypeIndex == 0 ? Colors.primaryColor : Colors.whiteColor,
                            ...styles.smallButton,
                        }}
                    >
                        <Text style={selectedTypeIndex == 0 ? { ...Fonts.whiteColor16Bold } : { ...Fonts.blackColor16Medium }}>
                            Personal
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => { setSelectedTypeIndex(1) }}
                        style={{
                            backgroundColor: selectedTypeIndex == 1 ? Colors.primaryColor : Colors.whiteColor,
                            ...styles.smallButton,
                        }}
                    >
                        <Text style={selectedTypeIndex == 1 ? { ...Fonts.whiteColor16Bold } : { ...Fonts.blackColor16Medium }}>
                            Community
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
}

export default RaiseComplaintScreen

const styles = StyleSheet.create({
    smallButton: {
        flex: 1,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.shadow,
        ...CommonStyles.center,
        padding: Sizes.fixPadding + 4.0,
        marginHorizontal: Sizes.fixPadding
    },
    textFieldWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginTop: Sizes.fixPadding
    },
    descriptionField: {
        ...Fonts.blackColor15Medium,
        paddingTop: 0,
        paddingBottom: 0,
        height: 100
    },
    addPhotoBox: {
        width: 70.0,
        height: 70.0,
        borderRadius: Sizes.fixPadding,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.center,
        ...CommonStyles.shadow,
        marginRight: Sizes.fixPadding + 5.0
    },
    attachPhotoWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        ...CommonStyles.rowAlignCenter
    },
    photoOptionIconWrapper: {
        width: 50.0,
        height: 50.0,
        borderRadius: 25.0,
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        ...CommonStyles.center
    },
    optionSheetStyle: {
        backgroundColor: Colors.whiteColor,
        borderTopLeftRadius: Sizes.fixPadding * 2.0,
        borderTopRightRadius: Sizes.fixPadding * 2.0,
        paddingBottom: Sizes.fixPadding - 5.0
    },
    complaintPhotoStyle: {
        width: 70.0,
        height: 70.0,
        borderRadius: Sizes.fixPadding,
    }
})