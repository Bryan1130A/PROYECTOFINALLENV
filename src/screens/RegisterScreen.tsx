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

//interface para las propiedades
interface Props {
    users: User[];
    addUser: (user: User) => void;
}

//interface para el formulario de registro
interface FormRegister {
    name: string;
    username: string;
    password: string;
    email: string;
    direction: string;
}

export const RegisterScreen = ({ users, addUser }: Props) => {
    //hook useState para manejar el estado del formulario
    const [formRegister, setFormRegister] = useState<FormRegister>({
        name: '',
        username: '',
        password: '',
        email: '',
        direction: ''
    });

    //hook useNavigation para navegar entre pantallas
    const navigation = useNavigation();

    //función para modificar el estado del formulario
    const changeForm = (property: string, value: string): void => {
        setFormRegister({ ...formRegister, [property]: value });
    }

    //función para verificar si existe el usuario
    const verifyUsername = (): User | undefined => {
        const existUsername = users.find(user => user.username === formRegister.username);
        return existUsername;
    }

    //función para generar los ids de los nuevos usuarios
    const getIdUser = (): number => {
        return users.length + 1;
    }

    // Validaciones
    const validateFields = (): string | null => {
        for (const [key, value] of Object.entries(formRegister)) {
            if (value.trim() === '') {
                return `Por favor, complete el campo: ${key.charAt(0).toUpperCase() + key.slice(1)}`;
            }
        }
        // Validar formato de correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formRegister.email)) {
            return 'Ingrese un correo electrónico válido';
        }
        // Validar longitud mínima de contraseña
        if (formRegister.password.length < 6) {
            return 'La contraseña debe tener al menos 6 caracteres';
        }
        // Validar longitud mínima de usuario
        if (formRegister.username.length < 8) {
            return 'El usuario debe tener al menos 8 caracteres';
        }
        return null;
    };

    //función permitir registro
    const handleSignUp = (): void => {
        const errorMsg = validateFields();
        if (errorMsg) {
            Alert.alert('Error', errorMsg);
            return;
        }

        //Validar que no exista el usuario
        if (verifyUsername() !== undefined) {
            Alert.alert('Error', 'El usuario ya existe');
            return;
        }

        //Crear el nuevo usuario (objeto)
        const newUser: User = {
            id: getIdUser(),
            name: formRegister.name,
            username: formRegister.username,
            password: formRegister.password,
            email: formRegister.email,
            direction: formRegister.direction,
        };

        //Agregar el nuevo usuario en el arreglo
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