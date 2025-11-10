import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Colors, screenWidth, Sizes, Fonts, CommonStyles } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'
import { useNavigation } from 'expo-router'
import CreditCard from 'react-native-credit-card-ui';
import CheckerCC from 'card-validator';
import * as cardValidator from "card-validator";

const CreditCardScreen = () => {

    const navigation = useNavigation();

    const [expiry, setExpiry] = useState('');
    const [holder, setHolder] = useState('');
    const [number, setNumber] = useState('');
    const [cvv, setCvv] = useState('');
    const [focusCvv, setFocusCvv] = useState(false);
    const [backspaceRemove, setBackspaceRemove] = useState(false);
    const [isValidHolder, setIsValidHolder] = useState('');
    const [isValidNumber, setIsValidNumber] = useState(true);
    const [cardType, setCardType] = useState('');
    const [expiryInfo, setExpiryInfo] = useState({});

    const getCardType = (number) => {
        const visaRegEx = /^4[0-9]{12}(?:[0-9]{3})?$/;
        const mastercardRegEx = /^5[1-5][0-9]{14}$/;
        const amexRegEx = /^3[47][0-9]{13}$/;
        const discoverRegEx = /^6(?:011|5[0-9]{2})[0-9]{12}$/;

        if (visaRegEx.test(number)) return "visa";
        if (mastercardRegEx.test(number)) return "mastercard";
        if (amexRegEx.test(number)) return "amex";
        if (discoverRegEx.test(number)) return "discover";
        return "mastercard";
    };

    const handleCardNumberChange = (value) => {
        let formattedText = value.split(" ").join("");
        if (formattedText.length > 0) {
            formattedText = formattedText.match(new RegExp(".{1,4}", "g")).join(" ");
        }
        setCardType(getCardType(value));
        if (formattedText.length === 19) {
            var numberValidation = cardValidator.number(value);
            setIsValidNumber(numberValidation.isValid);
        } else {
            setIsValidNumber(false);
        }
        setNumber(formattedText);
    };

    const formattedNumber = number.replace(/\s/g, "");

    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header={'Credit Card'} />
                <ScrollView
                    automaticallyAdjustKeyboardInsets={true}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: Sizes.fixPadding * 2.5 }}
                >
                    {cardView()}
                    {cardHolderInfo()}
                    {cardNumberInfo()}
                    {expiryAndCvvInfo()}
                </ScrollView>
            </View>
            {confirmButton()}
        </View>
    )

    function confirmButton() {
        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => { navigation.push('paymentSuccessReceipt/paymentSuccessReceiptScreen') }}
                style={{ ...CommonStyles.buttonStyle, marginVertical: Sizes.fixPadding * 2.0 }}
            >
                <Text style={{ ...Fonts.whiteColor18Bold }}>
                    Confirm
                </Text>
            </TouchableOpacity>
        )
    }

    function expiryAndCvvInfo() {
        const handleExpiryDate = (text) => {
            let textTemp = text;
            if (textTemp.length === 2) {
                if (
                    parseInt(textTemp.substring(0, 2)) > 12 ||
                    parseInt(textTemp.substring(0, 2)) === 0
                ) {
                    textTemp = textTemp[0];
                } else if (text.length === 2 && !backspaceRemove) {
                    textTemp += '/';
                    setBackspaceRemove(true);
                } else if (text.length === 2 && backspaceRemove) {
                    textTemp = textTemp[0];
                    setBackspaceRemove(false);
                }
            }
            setExpiry(textTemp);
        };
        return (
            <View style={{ ...CommonStyles.rowAlignCenter, marginHorizontal: Sizes.fixPadding }}>
                <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                    <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                        Expiry
                    </Text>
                    <View style={styles.textFieldWrapper}>
                        <TextInput
                            placeholder="MM/YY"
                            placeholderTextColor={Colors.grayColor}
                            value={expiry}
                            onChangeText={(value) => {
                                handleExpiryDate(value);
                                const expiryValidation = CheckerCC.expirationDate(value);
                                setExpiryInfo(expiryValidation);
                            }}
                            style={{ ...styles.textFieldStyle, color: !expiryInfo.isValid ? 'red' : Colors.blackColor }}
                            maxLength={5}
                            keyboardType="numeric"
                            cursorColor={Colors.primaryColor}
                            selectionColor={Colors.primaryColor}
                        />
                    </View>
                </View>
                <View style={{ flex: 1, marginHorizontal: Sizes.fixPadding }}>
                    <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                        Cvv
                    </Text>
                    <View style={styles.textFieldWrapper}>
                        <TextInput
                            placeholder="***"
                            placeholderTextColor={Colors.grayColor}
                            value={cvv}
                            onChangeText={(value) => setCvv(value)}
                            style={{ ...styles.textFieldStyle }}
                            maxLength={3}
                            keyboardType="numeric"
                            onFocus={() => { setFocusCvv(true) }}
                            onBlur={() => { setFocusCvv(false) }}
                            cursorColor={Colors.primaryColor}
                            selectionColor={Colors.primaryColor}
                        />
                    </View>
                </View>
            </View>
        )
    }

    function cardHolderInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0 }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Name on Card
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder="Enter Name On Card"
                        placeholderTextColor={Colors.grayColor}
                        value={holder}
                        onChangeText={(value) => {
                            setHolder(value)
                            const holderValidation = CheckerCC.cardholderName(value);
                            setIsValidHolder(holderValidation.isValid);
                        }}
                        style={{ ...styles.textFieldStyle, color: isValidHolder ? Colors.blackColor : 'red' }}
                        maxLength={26}
                        cursorColor={Colors.primaryColor}
                        selectionColor={Colors.primaryColor}
                    />
                </View>
            </View>
        )
    }

    function cardNumberInfo() {
        return (
            <View style={{ marginHorizontal: Sizes.fixPadding * 2.0, marginVertical: Sizes.fixPadding * 2.5 }}>
                <Text style={{ ...Fonts.blackColor16Medium, marginBottom: Sizes.fixPadding }}>
                    Card Number
                </Text>
                <View style={styles.textFieldWrapper}>
                    <TextInput
                        placeholder="1234  5678  9123  4567"
                        placeholderTextColor={Colors.grayColor}
                        value={number}
                        onChangeText={(value) => { handleCardNumberChange(value) }}
                        style={{ ...styles.textFieldStyle, color: cardType ? Colors.blackColor : 'red' }}
                        keyboardType="numeric"
                        maxLength={19}
                        cursorColor={Colors.primaryColor}
                        selectionColor={Colors.primaryColor}
                    />
                </View>
            </View>
        )
    }

    function cardView() {
        return (
            <CreditCard
                shiny
                bar={true}
                focused={focusCvv ? 'cvc' : null}
                number={formattedNumber}
                name={holder}
                expiry={expiry}
                cvc={cvv}
                bgColor={Colors.primaryColor}
                imageFront={require("../../assets/images/cardBg.png")}
                imageBack={require("../../assets/images/cardBg.png")}
                style={{ alignSelf: 'center', marginVertical: Sizes.fixPadding * 3.0 }}
                width={screenWidth - 40}
                height={200}
                type={cardType}
            />
        );
    }
}

export default CreditCardScreen;

const styles = StyleSheet.create({
    textFieldWrapper: {
        backgroundColor: Colors.whiteColor,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        ...CommonStyles.shadow
    },
    textFieldStyle: {
        ...Fonts.blackColor15Medium,
        paddingTop: 0,
        paddingBottom: 0,
    }
})