import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors, CommonStyles, Fonts, Sizes } from '../../constants/styles'
import MyStatusBar from '../../components/myStatusBar'
import { Header } from '../../components/header'

const eventsList = [
    {
        title: 'Holi Celebration',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
    {
        title: 'Christmas Celebration',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
    {
        title: 'New Year Celebration',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
    {
        title: 'Yoga Class',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
    {
        title: 'Motivation Seminar',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    },
];

const EventsScreen = () => {
    return (
        <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
            <MyStatusBar />
            <View style={{ flex: 1 }}>
                <Header header='Events' />
                {eventsInfo()}
            </View>
        </View>
    )

    function eventsInfo() {
        const renderItem = ({ item }) => (
            <View style={styles.eventWrapper}>
                <Text style={{ ...Fonts.primaryColor16Bold }}>
                    {item.title}
                </Text>
                <Text style={{ ...Fonts.grayColor14Medium, marginTop: Sizes.fixPadding - 5.0 }}>
                    {item.description}
                </Text>
            </View>
        )
        return (
            <FlatList
                data={eventsList}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: Sizes.fixPadding * 2.5 }}
            />
        )
    }
}

export default EventsScreen

const styles = StyleSheet.create({
    eventWrapper: {
        backgroundColor: Colors.whiteColor,
        ...CommonStyles.shadow,
        borderRadius: Sizes.fixPadding,
        padding: Sizes.fixPadding + 5.0,
        marginHorizontal: Sizes.fixPadding * 2.0,
        marginBottom: Sizes.fixPadding * 2.5
    }
})