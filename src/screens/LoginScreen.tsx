import React, { useState } from 'react';
import { StatusBar, Text, View, Alert, TouchableOpacity, Image } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';
import { styles } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { User } from '../navigator/StackNavigator';

interface Props {
    users: User[];  
}

interface FormLogin {
    username: string;
    password: string;
}

export const LoginScreen = ({ users }: Props) => {
    const [formLogin, setFormLogin] = useState<FormLogin>({
        username: '',
        password: ''
    });

    const [hiddenPassword, setHiddenPassword] = useState<boolean>(true);

    const navigation = useNavigation();

    const changeForm = (property: string, value: string): void => {
        setFormLogin({ ...formLogin, [property]: value });
    }

    const verifyUser = (): User | undefined => {
        return users.find(user => user.username === formLogin.username && user.password === formLogin.password);
    }

    const handleLogin = (): void => {
        if (formLogin.username === '' || formLogin.password === '') {
            Alert.alert('Error', 'Por favor, complete todos los campos');
            return;
        }

        if (!verifyUser()) {
            Alert.alert('Error', 'Usuario y/o contraseña incorrectos');
            return;
        }

        navigation.dispatch(CommonActions.navigate({ name: 'Home' }));
    }

    return (
        <View>
            <StatusBar backgroundColor="black" />
            <TitleComponent title="Inicio" />
            <BodyComponent>
                <Text style={styles.titleWelcome}>
                
                </Text>
                <Text style={styles.textDescription}>
                    ¡Bienvenido a Apple!
                </Text>

               
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: 'https://pngimg.com/uploads/apple_logo/apple_logo_PNG19688.png' }}
                        style={styles.appleLogo}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.containerForm}>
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
                        isPassword={hiddenPassword}
                    />
                    <Icon
                        name={hiddenPassword ? 'visibility' : 'visibility-off'}
                        size={20}
                        color={PRIMARY_COLOR}
                        style={styles.iconForm}
                        onPress={() => setHiddenPassword(!hiddenPassword)}
                    />
                </View>

                <ButtonComponent
                    textButton='Iniciar'
                    onPress={handleLogin}
                />

                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Register' }))}
                >
                    <Text style={styles.textRedirect}>
                        No tienes una cuenta? Regístrate ahora
                    </Text>
                </TouchableOpacity>
            </BodyComponent>
        </View>
    )
}

;
