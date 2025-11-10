import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Colors, CommonStyles, screenHeight, screenWidth, Sizes, Fonts } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import * as Animatable from 'react-native-animatable';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from 'expo-router';

const CallingScreen = () => {

    const navigation = useNavigation();

    const [micOn, setMicOn] = useState(false);
    const [volumOn, setVolumOn] = useState(false);

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1, justifyContent: 'space-between' }}>
                {imageWithName()}
                {callHandleButtons()}
            </View>
        </View>
    )

    function callHandleButtons() {
        return (
            <View
                style={{
                    ...CommonStyles.rowAlignCenter,
                    justifyContent: "space-evenly",
                    marginBottom: screenHeight / 9.0
                }}
            >
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { setVolumOn(!volumOn) }}
                    style={styles.speakerAndMuteButton}
                >
                    <MaterialIcons
                        name={!volumOn ? 'volume-up' : 'volume-off'}
                        color={Colors.whiteColor}
                        size={26}
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { navigation.pop() }}
                    style={styles.callEndButton}
                >
                    <MaterialIcons
                        name='call-end'
                        color={Colors.whiteColor}
                        size={40}
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { setMicOn(!micOn) }}
                    style={styles.speakerAndMuteButton}
                >
                    <MaterialIcons
                        name={!micOn ? 'mic-off' : 'mic'}
                        color={Colors.whiteColor}
                        size={26}
                    />
                </TouchableOpacity>
            </View>
        )
    }

    function imageWithName() {
        return (
            <View style={{ ...CommonStyles.center,marginHorizontal:Sizes.fixPadding*2.0 }}>
                <View style={{ ...CommonStyles.center, marginTop: screenHeight / 9.0 }}>
                    <Animatable.View
                        animation="zoomIn"
                        iterationCount='infinite'
                        direction='alternate'
                        style={styles.circle1}
                    />
                    <Animatable.View
                        animation="zoomIn"
                        iterationCount='infinite'
                        direction='reverse'
                        style={styles.circle2}
                    />
                    <View style={styles.callerImageWrapper}>
                        <Image
                            source={require('../../assets/images/users/user2.png')}
                            style={{ width: (screenWidth / 2.8) - 20, height: (screenWidth / 2.8) - 20, borderRadius: 60.0 }}
                        />
                    </View>
                </View>
                <Text style={{ ...Fonts.primaryColor16SemiBold, marginTop: Sizes.fixPadding * 2.5 }}>
                    Calling...
                </Text>
                <Text style={{ ...Fonts.blackColor16SemiBold, marginTop: Sizes.fixPadding,textAlign:'center' }}>
                    Perry Peterson
                </Text>
            </View>
        )
    }
}

export default CallingScreen

const styles = StyleSheet.create({
    circle1: {
        width: screenWidth / 2.8 + 30,
        height: screenWidth / 2.8 + 30,
        borderRadius: ((screenWidth / 2.8) + 30.0) / 2.0,
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.center
    },
    circle2: {
        position: 'absolute',
        width: screenWidth / 2.8 + 50,
        height: screenWidth / 2.8 + 50,
        borderRadius: ((screenWidth / 2.8) + 50.0) / 2.0,
        backgroundColor: Colors.lightPrimaryColor,
        ...CommonStyles.center
    },
    callerImageWrapper: {
        position: 'absolute',
        width: screenWidth / 2.8,
        height: screenWidth / 2.8,
        borderRadius: (screenWidth / 2.8) / 2.0,
        backgroundColor: Colors.primaryColor,
        ...CommonStyles.center,
    },
    speakerAndMuteButton: {
        ...CommonStyles.center,
        width: 50.0,
        height: 50.0,
        borderRadius: 25.0,
        backgroundColor: 'rgba(245, 151, 21, 0.6)'
    },
    callEndButton: {
        backgroundColor: Colors.redColor,
        width: 80.0,
        height: 80.0,
        borderRadius: 40.0,
        ...CommonStyles.center,
    }
})