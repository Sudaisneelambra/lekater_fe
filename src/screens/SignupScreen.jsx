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
  weak:        "#D97B6A",
  fair:        "#E2A84C",
  good:        "#C9A84C",
  strong:      "#6DBF8A",
};

function getStrength(pwd) {
  if (!pwd) return { label: "", bars: 0, color: COLORS.border };
  let score = 0;
  if (pwd.length >= 8)           score++;
  if (pwd.length >= 12)          score++;
  if (/[A-Z]/.test(pwd))         score++;
  if (/[0-9]/.test(pwd))         score++;
  if (/[^A-Za-z0-9]/.test(pwd))  score++;
  if (score <= 1) return { label: "Weak",   bars: 1, color: COLORS.weak };
  if (score === 2) return { label: "Fair",   bars: 2, color: COLORS.fair };
  if (score === 3) return { label: "Good",   bars: 3, color: COLORS.good };
  return              { label: "Strong", bars: 4, color: COLORS.strong };
}

function getRules(pwd) {
  return [
    { label: "At least 8 characters",       ok: pwd.length >= 8 },
    { label: "One uppercase letter (A–Z)",   ok: /[A-Z]/.test(pwd) },
    { label: "One number (0–9)",             ok: /[0-9]/.test(pwd) },
    { label: "One special character (!@#$)", ok: /[^A-Za-z0-9]/.test(pwd) },
  ];
}

export default function SignUpScreen({ navigation }) {
  const [form, setForm] = useState({
    full_name: "",
    phone:     "",
    email:     "",
    password:  "",
    confirm:   "",
  });
  const [showPass, setShowPass]   = useState(false);
  const [showConf, setShowConf]   = useState(false);
  const [focused, setFocused]     = useState(null);
  const [errors, setErrors]       = useState({});
  const [touched, setTouched]     = useState({});

  const set = (key, val) => {
    setForm(p => ({ ...p, [key]: val }));
    setErrors(p => ({ ...p, [key]: null }));
  };

  const blur = (key) => {
    setFocused(null);
    setTouched(p => ({ ...p, [key]: true }));
  };

  const strength   = getStrength(form.password);
  const rules      = getRules(form.password);
  const passMatch  = form.confirm.length > 0 && form.password === form.confirm;
  const passMismatch = form.confirm.length > 0 && form.password !== form.confirm;

  const validate = () => {
    const e = {};
    if (!form.full_name.trim())
      e.full_name = "Full name is required";
    else if (form.full_name.trim().length < 2)
      e.full_name = "Name must be at least 2 characters";

    if (!form.phone.trim())
      e.phone = "Phone number is required";
    else if (!/^\+?[0-9]{7,15}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Enter a valid phone number";

    if (!form.email.trim())
      e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Enter a valid email address";

    if (!form.password)
      e.password = "Password is required";
    else if (strength.bars < 2)
      e.password = "Password is too weak";

    if (!form.confirm)
      e.confirm = "Please confirm your password";
    else if (form.password !== form.confirm)
      e.confirm = "Passwords do not match";

    setErrors(e);
    setTouched({ full_name: true, phone: true, email: true, password: true, confirm: true });
    return Object.keys(e).length === 0;
  };

  const handleSignUp = () => {
    if (validate()) {
      // Payload matches DB columns
      const payload = {
        full_name:     form.full_name.trim(),
        email:         form.email.trim().toLowerCase(),
        phone:         form.phone.trim(),
        password_hash: form.password, // hash server-side
        is_active:     1,
      };
      console.log("Register payload →", payload);
      Alert.alert("Success", "Account created successfully!");
    }
  };

  const rowStyle = (key, extra = {}) => [
    styles.inputRow,
    focused === key && styles.inputFocused,
    touched[key] && errors[key] && styles.inputError,
    extra,
  ];

  const isValid = (key) => touched[key] && !errors[key] && form[key].length > 0;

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
        <View style={[styles.brand, { gap: 4 }]}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: '#C9A84C',
              borderRadius: 8,
              overflow: 'hidden',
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
          <Text style={styles.cardTitle}>Create Account</Text>
          <Text style={styles.cardSub}>
            Fill in your details to register a new account.
          </Text>

          {/* ── Full Name ── */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full Name</Text>
            <View style={rowStyle('full_name')}>
              <Text style={styles.icon}>👤</Text>
              <TextInput
                style={styles.input}
                value={form.full_name}
                onChangeText={v => set('full_name', v)}
                onFocus={() => setFocused('full_name')}
                onBlur={() => blur('full_name')}
                placeholder="John Doe"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="words"
                returnKeyType="next"
              />
              {isValid('full_name') && <Text style={styles.checkIcon}>✓</Text>}
            </View>
            {touched.full_name && errors.full_name && (
              <Text style={styles.errorText}>⚠ {errors.full_name}</Text>
            )}
          </View>

          {/* ── Phone ── */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={rowStyle('phone')}>
              <Text style={styles.icon}>📞</Text>
              <TextInput
                style={styles.input}
                value={form.phone}
                onChangeText={v => set('phone', v)}
                onFocus={() => setFocused('phone')}
                onBlur={() => blur('phone')}
                placeholder="+91 98765 43210"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="phone-pad"
                returnKeyType="next"
              />
              {isValid('phone') && <Text style={styles.checkIcon}>✓</Text>}
            </View>
            {touched.phone && errors.phone && (
              <Text style={styles.errorText}>⚠ {errors.phone}</Text>
            )}
          </View>

          {/* ── Email ── */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={rowStyle('email')}>
              <Text style={styles.icon}>✉</Text>
              <TextInput
                style={styles.input}
                value={form.email}
                onChangeText={v => set('email', v)}
                onFocus={() => setFocused('email')}
                onBlur={() => blur('email')}
                placeholder="you@company.com"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
              {isValid('email') && <Text style={styles.checkIcon}>✓</Text>}
            </View>
            {touched.email && errors.email && (
              <Text style={styles.errorText}>⚠ {errors.email}</Text>
            )}
          </View>

          {/* ── Password ── */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={rowStyle('password')}>
              <Text style={styles.icon}>🔒</Text>
              <TextInput
                style={styles.input}
                value={form.password}
                onChangeText={v => set('password', v)}
                onFocus={() => setFocused('password')}
                onBlur={() => blur('password')}
                placeholder="Create a strong password"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry={!showPass}
                returnKeyType="next"
              />
              <TouchableOpacity
                onPress={() => setShowPass(p => !p)}
                style={styles.eyeBtn}
              >
                <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁'}</Text>
              </TouchableOpacity>
            </View>

            {/* Strength Bars */}
            {form.password.length > 0 && (
              <View style={styles.strengthWrap}>
                <View style={styles.barsRow}>
                  {[1, 2, 3, 4].map(b => (
                    <View
                      key={b}
                      style={[
                        styles.bar,
                        {
                          backgroundColor:
                            b <= strength.bars ? strength.color : COLORS.border,
                        },
                      ]}
                    />
                  ))}
                </View>
                <Text style={[styles.strengthLabel, { color: strength.color }]}>
                  {strength.label}
                </Text>
              </View>
            )}

            {/* Rules */}
            {(focused === 'password' ||
              (touched.password && form.password.length > 0)) && (
              <View style={styles.rulesBox}>
                {rules.map((r, i) => (
                  <View key={i} style={styles.ruleRow}>
                    <Text
                      style={[
                        styles.ruleDot,
                        { color: r.ok ? COLORS.strong : COLORS.textMuted },
                      ]}
                    >
                      {r.ok ? '✓' : '○'}
                    </Text>
                    <Text
                      style={[
                        styles.ruleText,
                        { color: r.ok ? COLORS.strong : COLORS.textMuted },
                      ]}
                    >
                      {r.label}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {touched.password && errors.password && (
              <Text style={styles.errorText}>⚠ {errors.password}</Text>
            )}
          </View>

          {/* ── Confirm Password ── */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <View
              style={[
                styles.inputRow,
                focused === 'confirm' && styles.inputFocused,
                passMismatch && styles.inputError,
                passMatch && styles.inputSuccess,
              ]}
            >
              <Text style={styles.icon}>🔐</Text>
              <TextInput
                style={styles.input}
                value={form.confirm}
                onChangeText={v => set('confirm', v)}
                onFocus={() => setFocused('confirm')}
                onBlur={() => blur('confirm')}
                placeholder="Re-enter your password"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry={!showConf}
                returnKeyType="done"
                onSubmitEditing={handleSignUp}
              />
              <TouchableOpacity
                onPress={() => setShowConf(p => !p)}
                style={styles.eyeBtn}
              >
                <Text style={styles.eyeIcon}>{showConf ? '🙈' : '👁'}</Text>
              </TouchableOpacity>
              {passMatch && <Text style={styles.checkIcon}>✓</Text>}
            </View>

            {form.confirm.length > 0 && (
              <View style={styles.matchRow}>
                <View
                  style={[
                    styles.matchDot,
                    {
                      backgroundColor: passMatch ? COLORS.strong : COLORS.weak,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.matchText,
                    { color: passMatch ? COLORS.strong : COLORS.weak },
                  ]}
                >
                  {passMatch ? 'Passwords match' : 'Passwords do not match'}
                </Text>
              </View>
            )}

            {touched.confirm && errors.confirm && (
              <Text style={styles.errorText}>⚠ {errors.confirm}</Text>
            )}
          </View>

          {/* ── Submit ── */}
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={handleSignUp}
            activeOpacity={0.85}
          >
            <Text style={styles.submitBtnText}>Create Account →</Text>
          </TouchableOpacity>

          {/* ── Divider ── */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerLabel}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* ── Back to Login ── */}
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => navigation?.goBack()}
            activeOpacity={0.8}
          >
            <Text style={styles.loginBtnText}>
              Already have an account? Sign In
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          © {new Date().getFullYear()} LEKATER. All rights reserved.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root:   { flex: 1, backgroundColor: COLORS.bg },
  scroll: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 24, paddingVertical: 48 },

  // Brand
  brand:       { alignItems: "center", marginBottom: 36 },
  logoBox:     { width: 64, height: 64, borderRadius: 16, backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.gold, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  logoLetter:  { fontSize: 30, color: COLORS.gold, fontWeight: "700" },
  brandName:   { fontSize: 20, fontWeight: "700", color: COLORS.text, letterSpacing: 4 },
  brandRule:   { width: 32, height: 1.5, backgroundColor: COLORS.gold, marginVertical: 10 },
  brandTagline:{ fontSize: 11, color: COLORS.textMuted, letterSpacing: 2.5, textTransform: "uppercase" },

  // Card
  card: { backgroundColor: COLORS.surface, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 28, shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 10 },
  cardTitle: { fontSize: 26, fontWeight: "700", color: COLORS.text, marginBottom: 6 },
  cardSub:   { fontSize: 13, color: COLORS.textMuted, lineHeight: 20, marginBottom: 28 },

  // Fields
  fieldGroup:   { marginBottom: 20 },
  label:        { fontSize: 11, fontWeight: "600", color: COLORS.textMuted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 },
  inputRow:     { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.inputBg, borderRadius: 10, borderWidth: 1.5, borderColor: COLORS.border, paddingHorizontal: 14, height: 52 },
  inputFocused: { borderColor: COLORS.borderFocus },
  inputError:   { borderColor: COLORS.weak },
  inputSuccess: { borderColor: COLORS.strong },
  icon:         { fontSize: 15, marginRight: 10, opacity: 0.6 },
  input:        { flex: 1, fontSize: 15, color: COLORS.text, height: "100%", paddingVertical: 0 },
  eyeBtn:       { padding: 4 },
  eyeIcon:      { fontSize: 16 },
  checkIcon:    { fontSize: 15, color: COLORS.strong, marginLeft: 6, fontWeight: "700" },
  errorText:    { fontSize: 12, color: COLORS.error, marginTop: 5 },

  // Strength
  strengthWrap:  { flexDirection: "row", alignItems: "center", marginTop: 10, gap: 8 },
  barsRow:       { flexDirection: "row", gap: 5, flex: 1 },
  bar:           { flex: 1, height: 4, borderRadius: 4 },
  strengthLabel: { fontSize: 12, fontWeight: "600", minWidth: 46 },

  // Rules
  rulesBox: { backgroundColor: COLORS.bg, borderRadius: 8, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginTop: 10, gap: 6 },
  ruleRow:  { flexDirection: "row", alignItems: "center", gap: 8 },
  ruleDot:  { fontSize: 13, fontWeight: "700", width: 14 },
  ruleText: { fontSize: 12, lineHeight: 18 },

  // Match
  matchRow:  { flexDirection: "row", alignItems: "center", marginTop: 7, gap: 6 },
  matchDot:  { width: 7, height: 7, borderRadius: 4 },
  matchText: { fontSize: 12, fontWeight: "500" },

  // Buttons
  submitBtn:     { backgroundColor: COLORS.gold, borderRadius: 10, height: 52, alignItems: "center", justifyContent: "center", marginTop: 4, shadowColor: COLORS.gold, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 6 },
  submitBtnText: { fontSize: 15, fontWeight: "700", color: "#111", letterSpacing: 1 },

  divider:      { flexDirection: "row", alignItems: "center", marginVertical: 24 },
  dividerLine:  { flex: 1, height: 1, backgroundColor: COLORS.border },
  dividerLabel: { fontSize: 11, color: COLORS.textMuted, marginHorizontal: 14, letterSpacing: 1.5 },

  loginBtn:     { borderWidth: 1.5, borderColor: COLORS.goldMuted, borderRadius: 10, height: 52, alignItems: "center", justifyContent: "center" },
  loginBtnText: { fontSize: 14, fontWeight: "600", color: COLORS.gold, letterSpacing: 0.5 },

  footer: { textAlign: "center", marginTop: 32, fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.5 },
});