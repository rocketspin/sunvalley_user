import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, Sizes, Fonts } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from 'expo-router'
import { PickImageOptionSheet } from '../../components/pickImageOptionSheet'

const AddVehicleScreen = () => {

    const navigation = useNavigation();

    const [showImageOptionSheet, setShowImageOptionSheet] = useState(false);
    const [vehicleModel, setVehicleModel] = useState('');
    const [vehicleNumber, setVehicleNumber] = useState('');
    const [vehicleColor, setVehicleColor] = useState('');

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Add Vehicle'} />
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    automaticallyAdjustKeyboardInsets={true}
                >
                    {addPhotoInfo()}
                    {vehicleModelInfo()}
                    {vehicleNumberInfo()}
                    {vehicleColorInfo()}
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

    function vehicleColorInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginBottom: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Vehicle Color
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Vehicle Color'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={vehicleColor}
                        onChangeText={(text) => { setVehicleColor(text) }}
                    />
                </View>
            </View>
        )
    }

    function vehicleNumberInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Vehicle Number
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Vehicle Number'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={vehicleNumber}
                        onChangeText={(text) => { setVehicleNumber(text) }}
                    />
                </View>
            </View>
        )
    }

    function vehicleModelInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, }}>
                <Text style={{ ...Fonts.blackColor16Medium }}>
                    Vehicle Model
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder='Enter Vehicle Model'
                        placeholderTextColor={Colors.grayColor}
                        selectionColor={Colors.primaryColor}
                        cursorColor={Colors.primaryColor}
                        numberOfLines={1}
                        style={{ ...Fonts.blackColor15Medium, paddingTop: 0, paddingBottom: 0 }}
                        value={vehicleModel}
                        onChangeText={(text) => { setVehicleModel(text) }}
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
                    Add Vehicle Photo
                </Text>
            </View>
        )
    }
}

export default AddVehicleScreen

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