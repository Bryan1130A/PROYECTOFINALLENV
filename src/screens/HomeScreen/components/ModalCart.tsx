import React from 'react';
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { styles } from '../../../theme/appTheme';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PRIMARY_COLOR } from '../../../commons/constants';
import { Cart } from '../HomeScreen';

interface Props {
    visible: boolean;
    setShowModal: () => void;
    cart: Cart[];
    onBuy: () => void; // ✅ nueva prop
}

export const ModalCart = ({ visible, setShowModal, cart, onBuy }: Props) => {
    const { width } = useWindowDimensions();

    // Calcular total a pagar
    const totalPay = (): number => {
        return cart.reduce((acc, product) => acc + product.total, 0);
    };

    return (
        <Modal visible={visible} animationType='fade' transparent={true}>
            <View style={styles.containerModal}>
                <View style={{ ...styles.modal, width: width * 0.80 }}>
                    <View style={styles.headerModal}>
                        <Text style={styles.titleModal}>Mis Productos</Text>
                        <View style={styles.containerIcon}>
                            <Icon
                                name='cancel'
                                size={18}
                                color={PRIMARY_COLOR}
                                onPress={setShowModal}
                            />
                        </View>
                    </View>

                    {/* Mostrar mensaje si carrito vacío */}
                    {cart.length === 0 ? (
                        <Text style={{ textAlign: 'center', marginVertical: 20, color: '#555' }}>
                            El carrito está vacío 🛒
                        </Text>
                    ) : (
                        <>
                            <View style={localStyles.headerTable}>
                                <Text style={localStyles.textHeaderTable}>Producto</Text>
                                <View style={localStyles.headerTableInfo}>
                                    <Text
                                        style={{ ...localStyles.textHeaderTable, marginHorizontal: 9 }}
                                    >
                                        Pre.
                                    </Text>
                                    <Text
                                        style={{ ...localStyles.textHeaderTable, marginHorizontal: 6 }}
                                    >
                                        Cant.
                                    </Text>
                                    <Text
                                        style={{ ...localStyles.textHeaderTable, marginLeft: 9 }}
                                    >
                                        Total
                                    </Text>
                                </View>
                            </View>

                            <FlatList
                                data={cart}
                                renderItem={({ item }) => (
                                    <View style={localStyles.headerTable}>
                                        <Text>{item.name}</Text>
                                        <View style={localStyles.headerTableInfo}>
                                            <Text style={{ paddingHorizontal: 15 }}>
                                                ${item.price.toFixed(2)}
                                            </Text>
                                            <Text style={{ paddingHorizontal: 10 }}>
                                                {item.quantity}
                                            </Text>
                                            <Text style={{ paddingLeft: 15 }}>
                                                ${item.total.toFixed(2)}
                                            </Text>
                                        </View>
                                    </View>
                                )}
                                keyExtractor={item => item.id.toString()}
                            />

                            <View style={localStyles.containerTotalPay}>
                                <Text style={localStyles.textTotalPay}>
                                    Total pagar: ${totalPay().toFixed(2)}
                                </Text>
                            </View>
                        </>
                    )}

                    {/* Botón Comprar */}
                    <TouchableOpacity
                        style={{
                            ...styles.buttonAddCart,
                            opacity: cart.length === 0 ? 0.5 : 1,
                        }}
                        onPress={onBuy}
                        disabled={cart.length === 0}
                    >
                        <Text style={styles.buttonAddCartText}>Comprar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const localStyles = StyleSheet.create({
    headerTable: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    headerTableInfo: {
        flexDirection: 'row',
    },
    textHeaderTable: {
        fontSize: 15,
        fontWeight: 'bold',
        color: PRIMARY_COLOR,
    },
    containerTotalPay: {
        alignItems: 'flex-end',
        marginTop: 15,
    },
    textTotalPay: {
        fontSize: 15,
        fontWeight: 'bold',
        color: PRIMARY_COLOR,
    },
});
