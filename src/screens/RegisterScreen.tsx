import React, { useState } from 'react';
import { Alert, StatusBar, Text, TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import { PRIMARY_COLOR } from '../commons/constants';
import { TitleComponent } from '../components/TitleComponent';
import { BodyComponent } from '../components/BodyComponent';
import { styles } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { User } from '../navigator/StackNavigator';


interface Props {
    users: User[];
    addUser: (user: User) => void;
}


interface FormRegister {
    name: string;
    username: string;
    password: string;
    email: string;
    direction: string;
}

export const RegisterScreen = ({ users, addUser }: Props) => {
    
    const [formRegister, setFormRegister] = useState<FormRegister>({
        name: '',
        username: '',
        password: '',
        email: '',
        direction: ''
    });

    
    const navigation = useNavigation();

    
    const changeForm = (property: string, value: string): void => {
        setFormRegister({ ...formRegister, [property]: value });
    }

    
    const verifyUsername = (): User | undefined => {
        const existUsername = users.find(user => user.username === formRegister.username);
        return existUsername;
    }

    
    const getIdUser = (): number => {
        return users.length + 1;
    }

    
    const validateFields = (): string | null => {
        for (const [key, value] of Object.entries(formRegister)) {
            if (value.trim() === '') {
                return `Por favor, complete el campo: ${key.charAt(0).toUpperCase() + key.slice(1)}`;
            }
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formRegister.email)) {
            return 'Ingrese un correo electrónico válido';
        }
        
        if (formRegister.password.length < 6) {
            return 'La contraseña debe tener al menos 6 caracteres';
        }
        
        if (formRegister.username.length < 8) {
            return 'El usuario debe tener al menos 8 caracteres';
        }
        return null;
    };

    
    const handleSignUp = (): void => {
        const errorMsg = validateFields();
        if (errorMsg) {
            Alert.alert('Error', errorMsg);
            return;
        }

        
        if (verifyUsername() !== undefined) {
            Alert.alert('Error', 'El usuario ya existe');
            return;
        }

        
        const newUser: User = {
            id: getIdUser(),
            name: formRegister.name,
            username: formRegister.username,
            password: formRegister.password,
            email: formRegister.email,
            direction: formRegister.direction,
        };

        
        addUser(newUser);
        Alert.alert('Éxito', 'Usuario registrado correctamente');
        navigation.goBack();
    };

    return (
        <View>
            <StatusBar backgroundColor="black" />
            <TitleComponent title="Regístrate" />
            <BodyComponent>
                <Text style={styles.titleWelcome}>
                   !Registrate en Apple!
                </Text>
                <Text style={styles.textDescription}>
                    Realiza tus compras de manera rápida y segura
                </Text>
                <View style={styles.containerForm}>
                    <InputComponent
                        placeholder='Nombre'
                        keyboardType='default'
                        changeForm={changeForm}
                        property='name'
                    />
                    <InputComponent
                        placeholder='Usuario'
                        keyboardType='default'
                        changeForm={changeForm}
                        property='username'
                    />
                    <InputComponent
                        placeholder='Contraseña'
                        keyboardType='default'
                        changeForm={changeForm}
                        property='password'
                        isPassword={true}
                    />
                    <InputComponent
                        placeholder='Correo electrónico'
                        keyboardType='email-address'
                        changeForm={changeForm}
                        property='email'
                    />
                    <InputComponent
                        placeholder='Dirección'
                        keyboardType='default'
                        changeForm={changeForm}
                        property='direction'
                    />
                </View>
                <ButtonComponent textButton='Registrar' onPress={handleSignUp} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Login' }))}
                >
                    <Text style={styles.textRedirect}>
                        Ya tienes una cuenta? Iniciar sesión ahora
                    </Text>
                </TouchableOpacity>
            </BodyComponent>
        </View>
    );
}