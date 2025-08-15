import React, { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

interface Props {
    children: ReactNode;
}

export const BodyComponent = ({ children }: Props) => {
    const { height } = useWindowDimensions();

    return (
        <View style={[styles.container, { height: height * 0.99}]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff', 
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 25,
        paddingTop: 30,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: -2 },
        shadowRadius: 8,
        elevation: 8,
    },
});
