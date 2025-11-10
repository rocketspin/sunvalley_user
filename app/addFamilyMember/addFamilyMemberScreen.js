import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Sizes, Fonts } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'
import { PickImageOptionSheet } from '../../components/pickImageOptionSheet'

const AddFamilyMemberScreen = () => {

    const navigation = useNavigation();

    const [name, setName] = useState('');
    const [relation, setRelation] = useState('');
    const [mobileNumber, setMobileNumber] = useState("");
    const [showImageOptionSheet, setShowImageOptionSheet] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Add Family Member'} />
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    automaticallyAdjustKeyboardInsets={true}
                >
                    {addPhotoInfo()}
                    {nameInfo()}
                    {relationInfo()}
                    {mobileNumberInfo()}
                </ScrollView>
            </View>
            {addButton()}
            <PickImageOptionSheet
                title='Add Photo'
                show={showImageOptionSheet}
                setShow={setShowImageOptionSheet}
            />
        </View>
    )

    function addButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.pop() }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Add
                </Text>
            </TouchableOpacity>
        )
    }

    function mobileNumberInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginBottom: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Mobile number
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Mobile Number'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={mobileNumber}
                        onChangeText={(text) => { setMobileNumber(text) }}
                        keyboardType='phone-pad'
                    />
                </View>
            </View>
        )
    }

    function relationInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Relation
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Relation'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={relation}
                        onChangeText={(text) => { setRelation(text) }}
                    />
                </View>
            </View>
        )
    }

    function nameInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    User Name
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Name'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={name}
                        onChangeText={(text) => { setName(text) }}
                    />
                </View>
            </View>
        )
    }

    function addPhotoInfo() {
        return (
            <View style={{ ...CommonStyles.center, marginVertical: Sizes.fixPadding * 4.0, marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => { setShowImageOptionSheet(true) }}
                    style={styles.addPhotoOptionWrapper}
                >
                    <MaterialIcons
                        name='add-a-photo'
                        color={Colors.primaryColor}
                        size={40}
                    />
                </TouchableOpacity>
                <Text style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding + 5.0 }}>
                    Add Family Member Photo
                </Text>
            </View>
        )
    }
}

export default AddFamilyMemberScreen

const styles = StyleSheet.create({
    addPhotoOptionWrapper: {
        backgroundColor: Colors.lightPrimaryColor,
        height: 100.0,
        width: 100.0,
        borderRadius: Sizes.fixPadding,
        ...CommonStyles.center,
        alignSelf: 'center'
    },
    textFieldWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginTop: Sizes.fixPadding
    }
})