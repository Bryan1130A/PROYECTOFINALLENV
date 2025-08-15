import React from 'react';
import { KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native';
import { INPUT_COLOR, PRIMARY_COLOR } from '../commons/constants';

interface Props {
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
    changeForm: (property: string, value: string) => void;
    property: string;
    isPassword?: boolean;
}

export const InputComponent = ({ placeholder, keyboardType, changeForm, property, isPassword = false }: Props) => {
    return (
        <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType}
            onChangeText={(value) => changeForm(property, value)}
            secureTextEntry={isPassword}
            placeholderTextColor="#999"
            style={styles.inputText}
        />
    );
};

const styles = StyleSheet.create({
    inputText: {
        backgroundColor: INPUT_COLOR,
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 12,
        marginVertical: 8,
        fontSize: 15,
        color: PRIMARY_COLOR,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 2,
    },
});
