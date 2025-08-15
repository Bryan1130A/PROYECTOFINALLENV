import { StyleSheet } from "react-native";
import { PRIMARY_COLOR, SECONDARY_COLOR, TERTIARY_COLOR } from "../commons/constants";

export const styles = StyleSheet.create({
    // General container
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },

    // Logo
    logoContainer: {
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 15,
    },
    logo: {
        width: 180,
        height: 100,
        resizeMode: 'contain',
    },

    // Título de bienvenida
    titleWelcome: {
        fontSize: 26,
        fontWeight: '600',
        fontFamily: 'System',
        color: PRIMARY_COLOR,
        textAlign: 'center',
        marginBottom: 10,
    },

    // Texto descriptivo
    textDescription: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: 'System',
        color: '#444',
        textAlign: 'center',
        paddingHorizontal: 20,
        paddingBottom: 10,
    },

    // Formulario
    containerForm: {
        backgroundColor: '#ffffff',
        marginHorizontal: 20,
        padding: 20,
        borderRadius: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        marginTop: 20,
        marginBottom: 25,
    },

    iconForm: {
        position: 'absolute',
        right: 35,
        top: 100,
    },

    textRedirect: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: 'System',
        color: PRIMARY_COLOR,
        textAlign: 'center',
        marginTop: 15,
    },

    // Modal
    containerModal: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    modal: {
        backgroundColor: SECONDARY_COLOR,
        padding: 25,
        marginHorizontal: 20,
        borderRadius: 12,
        width: '90%',
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 6,
    },

    headerModal: {
        flexDirection: 'row',
        borderBottomColor: '#ddd',
        borderBottomWidth: 1,
        paddingBottom: 10,
        marginBottom: 15,
    },

    containerIcon: {
        flex: 1,
        alignItems: 'flex-end',
    },

    titleModal: {
        fontSize: 20,
        fontWeight: '600',
        fontFamily: 'System',
        color: PRIMARY_COLOR,
    },

    imageModal: {
        width: 160,
        height: 160,
        borderRadius: 12,
    },

    containerImageM: {
        alignItems: 'center',
        marginBottom: 15,
    },

    containerQuantity: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 10,
    },

    buttonQuantity: {
        height: 48,
        width: 48,
        backgroundColor: PRIMARY_COLOR,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 24,
        marginHorizontal: 10,
    },

    buttonQuantityText: {
        color: SECONDARY_COLOR,
        fontSize: 20,
        fontWeight: '600',
        fontFamily: 'System',
    },

    textQuantity: {
        fontSize: 18,
        fontWeight: '500',
        fontFamily: 'System',
        color: '#333',
    },

    buttonAddCart: {
        backgroundColor: TERTIARY_COLOR,
        marginTop: 20,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 8,
    },

    textIconCart: {
        backgroundColor: SECONDARY_COLOR,
        paddingHorizontal: 5,
        borderRadius: 25,
        fontWeight: '600',
        fontFamily: 'System',
        fontSize: 13,
        marginRight: 5,
        color: PRIMARY_COLOR,
    },

    buttonAddCartText: {
        color: SECONDARY_COLOR,
        fontWeight: '600',
        fontFamily: 'System',
        fontSize: 16,
    },

    textStock: {
        fontSize: 17,
        fontWeight: '500',
        fontFamily: 'System',
        color: '#b00020',
        textAlign: 'center',
        marginTop: 10,
    },

    imageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },

    appleLogo: {
        width: 300,
        height: 100,
    },

    floatingCartIcon: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: PRIMARY_COLOR,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 25,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});
