import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import { showSuccess } from '../utils/toast';
import {login} from '../api/authApi';

const COLORS = {
  bg:          "#1A1A1A",
  surface:     "#242424",
  border:      "#2E2E2E",
  borderFocus: "#C9A84C",
  gold:        "#C9A84C",
  goldMuted:   "#7A5F25",
  text:        "#F0EDE6",
  textMuted:   "#8A8478",
  error:       "#D97B6A",
  inputBg:     "#1E1E1E",
};

export default function LoginScreen({ navigation }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused]   = useState(null);
  const [errors, setErrors]     = useState({});

  const validate = () => {
    const e = {};
    if (!email.trim())    e.email    = "Email is required";
    if (!password.trim()) e.password = "Password is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async() => {
    if (validate()) {
      const data = await login(email, password);
      Alert.alert("Success", "Login successful!");
      showSuccess("Login successful!");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Brand ── */}
        <View style={[styles.brand,{gap:4}]}>
          <View 
             style={{
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: '#C9A84C',
              borderRadius: 8,
              overflow: 'hidden'
            }}
          >
          <Image
            source={require('../assets/le_logo.jpg')}
            style={{ width: 150, height: 80 }}
            resizeMode="contain"
          />
          </View>
          <Text style={styles.brandTagline}>Enterprise Portal</Text>
        </View>

        {/* ── Card ── */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign In</Text>
          <Text style={styles.cardSub}>
            Welcome back — enter your credentials to continue.
          </Text>

          {/* Email Field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View
              style={[
                styles.inputRow,
                focused === 'email' && styles.inputFocused,
                errors.email && styles.inputError,
              ]}
            >
              <Text style={styles.icon}>✉</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={v => {
                  setEmail(v);
                  setErrors(p => ({ ...p, email: null }));
                }}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                placeholder="you@company.com"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
            </View>
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
            ) : null}
          </View>

          {/* Password Field */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Password</Text>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Forgot Password', 'Reset link sent!')
                }
              >
                <Text style={styles.forgotLink}>Forgot password?</Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.inputRow,
                focused === 'password' && styles.inputFocused,
                errors.password && styles.inputError,
              ]}
            >
              <Text style={styles.icon}>🔒</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={v => {
                  setPassword(v);
                  setErrors(p => ({ ...p, password: null }));
                }}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                placeholder="Enter your password"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry={!showPass}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
              <TouchableOpacity
                onPress={() => setShowPass(p => !p)}
                style={styles.eyeBtn}
              >
                <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁'}</Text>
              </TouchableOpacity>
            </View>
            {errors.password ? (
              <Text style={styles.errorText}>{errors.password}</Text>
            ) : null}
          </View>

          {/* Sign In Button */}
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleLogin}
            activeOpacity={0.85}
          >
            <Text style={styles.loginBtnText}>Sign In →</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerLabel}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            style={styles.signupBtn}
            onPress={() => navigation.navigate('SignUp')}
            activeOpacity={0.8}
          >
            <Text style={styles.signupBtnText}>Create an Account</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          © {new Date().getFullYear()} LEKATER. All rights reserved.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
  },

  // Brand
  brand: {
    alignItems: "center",
    marginBottom: 36,
  },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  logoLetter: {
    fontSize: 30,
    color: COLORS.gold,
    fontWeight: "700",
  },
  brandName: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    letterSpacing: 4,
  },
  brandRule: {
    width: 32,
    height: 1.5,
    backgroundColor: COLORS.gold,
    marginVertical: 10,
  },
  brandTagline: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 2.5,
    textTransform: "uppercase",
  },

  // Card
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 6,
  },
  cardSub: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 20,
    marginBottom: 28,
  },

  // Fields
  fieldGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textMuted,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  forgotLink: {
    fontSize: 12,
    color: COLORS.gold,
    fontWeight: "500",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.inputBg,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: 8,
    height: 52,
  },
  inputFocused: {
    borderColor: COLORS.borderFocus,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  icon: {
    fontSize: 15,
    marginRight: 10,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    height: "100%",
    paddingVertical: 0,
  },
  eyeBtn: {
    padding: 4,
  },
  eyeIcon: {
    fontSize: 16,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.error,
    marginTop: 5,
  },

  // Login Button
  loginBtn: {
    backgroundColor: COLORS.gold,
    borderRadius: 10,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  loginBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111111",
    letterSpacing: 1,
  },

  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginHorizontal: 14,
    letterSpacing: 1.5,
  },

  // Sign Up Button
  signupBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.goldMuted,
    borderRadius: 10,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  signupBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.gold,
    letterSpacing: 0.5,
  },

  // Footer
  footer: {
    textAlign: "center",
    marginTop: 32,
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
});