import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { PRIMARY_COLOR } from '../commons/constants';

interface Props {
    title: string;
}

export const TitleComponent = ({ title }: Props) => {
    const { height } = useWindowDimensions();

    return (
        <View style={[styles.container, { height: height * 0. }]}>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent', 
        paddingTop: 15,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: PRIMARY_COLOR,
        textAlign: 'center',
        letterSpacing: 1,
    },
});
