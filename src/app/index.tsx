import { accountViewModel } from "@/src/config/container";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [balance, setBalance] = useState<number>(0);
  const [accountId, setAccountId] = useState<string>("");
  const [isActive, setIsActive] = useState<boolean>(false);
  const [amount, setAmount] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleOpenAccount = async () => {
    setLoading(true);
    try {
      const account = await accountViewModel.open();
      setBalance(account.balance);
      setAccountId(account.id);
      setIsActive(account.isActive);
      Alert.alert("✅ Éxito", `Cuenta creada exitosamente\nID: ${account.id}`);
    } catch (error) {
      Alert.alert("❌ Error", String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async () => {
    const depositAmount = parseFloat(amount);
    if (isNaN(depositAmount) || depositAmount <= 0) {
      Alert.alert("⚠️ Atención", "Por favor ingresa un monto válido");
      return;
    }

    setLoading(true);
    try {
      const account = await accountViewModel.deposit(depositAmount);
      setBalance(account.balance);
      setAmount("");
      Alert.alert(
        "✅ Depósito exitoso",
        `Se depositaron $${depositAmount.toFixed(2)}`,
      );
    } catch (error) {
      Alert.alert("❌ Error", String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async () => {
    const withdrawAmount = parseFloat(amount);
    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      Alert.alert("⚠️ Atención", "Por favor ingresa un monto válido");
      return;
    }

    setLoading(true);
    try {
      const account = await accountViewModel.withdraw(withdrawAmount);
      setBalance(account.balance);
      setAmount("");
      Alert.alert(
        "✅ Retiro exitoso",
        `Se retiraron $${withdrawAmount.toFixed(2)}`,
      );
    } catch (error) {
      Alert.alert("❌ Error", String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleCloseAccount = () => {
    Alert.alert(
      "⚠️ Confirmar cierre",
      "¿Estás seguro de que deseas cerrar tu cuenta? Esta acción no se puede deshacer.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar cuenta",
          style: "destructive",
          onPress: async () => {
            setLoading(true);
            try {
              await accountViewModel.close();
              setBalance(0);
              setAccountId("");
              setIsActive(false);
              Alert.alert(
                "✅ Cuenta cerrada",
                "Tu cuenta ha sido cerrada correctamente",
              );
            } catch (error) {
              Alert.alert("❌ Error", String(error));
            } finally {
              setLoading(false);
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with gradient effect */}
      <View style={styles.headerGradient}>
        <View style={styles.header}>
          <Text style={styles.emoji}>🏦</Text>
          <Text style={styles.title}>Bank-YEI</Text>
          <Text style={styles.subtitle}>Tu banco digital de confianza</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Account Card */}
        <View style={styles.cardContainer}>
          <View
            style={[
              styles.card,
              isActive ? styles.cardActive : styles.cardInactive,
            ]}
          >
            {isActive ? (
              <>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.cardLabel}>Balance disponible</Text>
                    <Text style={styles.cardBalance}>
                      ${balance.toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusBadgeText}>✓ Activa</Text>
                  </View>
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardId}>•••• {accountId.slice(-4)}</Text>
                  <Text style={styles.cardType}>CUENTA DIGITAL</Text>
                </View>
              </>
            ) : (
              <View style={styles.noAccountContainer}>
                <Text style={styles.noAccountIcon}>🔒</Text>
                <Text style={styles.noAccountTitle}>
                  No tienes una cuenta activa
                </Text>
                <Text style={styles.noAccountText}>
                  Abre tu cuenta digital ahora y comienza a disfrutar de
                  nuestros servicios
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Open Account Button */}
        {!isActive && (
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.buttonDisabled]}
            onPress={handleOpenAccount}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>
              {loading ? "⏳ Procesando..." : "✨ Abrir mi cuenta"}
            </Text>
          </TouchableOpacity>
        )}

        {/* Operations Section */}
        {isActive && (
          <>
            {/* Amount Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Monto de la operación</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.input}
                  placeholder="0.00"
                  placeholderTextColor="#999"
                  keyboardType="decimal-pad"
                  value={amount}
                  onChangeText={setAmount}
                  editable={!loading}
                />
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.depositButton,
                  loading && styles.buttonDisabled,
                ]}
                onPress={handleDeposit}
                disabled={loading}
                activeOpacity={0.8}
              >
                <Text style={styles.actionIcon}>💰</Text>
                <Text style={styles.actionButtonText}>Depositar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.actionButton,
                  styles.withdrawButton,
                  loading && styles.buttonDisabled,
                ]}
                onPress={handleWithdraw}
                disabled={loading}
                activeOpacity={0.8}
              >
                <Text style={styles.actionIcon}>💸</Text>
                <Text style={styles.actionButtonText}>Retirar</Text>
              </TouchableOpacity>
            </View>

            {/* Close Account Button */}
            <TouchableOpacity
              style={[styles.dangerButton, loading && styles.buttonDisabled]}
              onPress={handleCloseAccount}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={styles.dangerButtonText}>🔐 Cerrar cuenta</Text>
            </TouchableOpacity>

            {/* Info Footer */}
            <View style={styles.infoFooter}>
              <Text style={styles.infoText}>
                💡 Tus transacciones están protegidas con tecnología de última
                generación
              </Text>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerGradient: {
    backgroundColor: "#4F46E5",
    paddingTop: 60,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    alignItems: "center",
  },
  emoji: {
    fontSize: 50,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    color: "#E0E7FF",
    fontWeight: "500",
  },
  content: {
    padding: 20,
  },
  cardContainer: {
    marginTop: -30,
    marginBottom: 25,
  },
  card: {
    borderRadius: 20,
    padding: 25,
    minHeight: 180,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  cardActive: {
    backgroundColor: "#1F2937",
  },
  cardInactive: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  cardLabel: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  cardBalance: {
    fontSize: 38,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  statusBadge: {
    backgroundColor: "#10B981",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardId: {
    fontSize: 16,
    color: "#9CA3AF",
    fontWeight: "600",
    letterSpacing: 2,
  },
  cardType: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "700",
    letterSpacing: 1,
  },
  noAccountContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  noAccountIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  noAccountTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
    textAlign: "center",
  },
  noAccountText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  primaryButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: 20,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  inputContainer: {
    marginBottom: 25,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    paddingHorizontal: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: "700",
    color: "#4F46E5",
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 24,
    fontWeight: "600",
    color: "#1F2937",
    paddingVertical: 16,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 15,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  depositButton: {
    backgroundColor: "#10B981",
  },
  withdrawButton: {
    backgroundColor: "#F59E0B",
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  dangerButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#EF4444",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  dangerButtonText: {
    color: "#EF4444",
    fontSize: 15,
    fontWeight: "700",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  infoFooter: {
    backgroundColor: "#EFF6FF",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
    borderLeftWidth: 4,
    borderLeftColor: "#4F46E5",
  },
  infoText: {
    fontSize: 13,
    color: "#3730A3",
    lineHeight: 18,
    textAlign: "center",
  },
});
