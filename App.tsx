import React, {useState} from 'react';
import {
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';

type User = {
  fullName: string;
  email: string;
  password: string;
  dob: string;
  phone: string;
};

// Reusable Input Component
function CustomInput({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
    </View>
  );
}

// Reusable Button Component
function CustomButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function App() {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');
  const [users, setUsers] = useState<User[]>([]);

  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup Function
  const handleSignup = () => {
    if (
      fullName === '' ||
      signupEmail === '' ||
      signupPassword === '' ||
      dob === '' ||
      phone === ''
    ) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newUser: User = {
      fullName,
      email: signupEmail,
      password: signupPassword,
      dob,
      phone,
    };

    setUsers([...users, newUser]);

    Alert.alert('Success', 'Registration successful');

    setLoginEmail(signupEmail);
    setLoginPassword('');

    setFullName('');
    setSignupEmail('');
    setSignupPassword('');
    setDob('');
    setPhone('');

    setScreen('login');
  };

  // Login Function
  const handleLogin = () => {
    const foundUser = users.find(
      user => user.email === loginEmail && user.password === loginPassword,
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <View style={styles.container}>
     <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {screen === 'signup' ? (
          <View style={styles.form}>
            <Text style={styles.logo}>● Loginopium</Text>

            <Text style={styles.heading}>Sign up</Text>
            <Text style={styles.subtitle}>Create an account to continue</Text>

            <CustomInput
              label="Full Name"
              placeholder="Enter your full name"
              value={fullName}
              onChangeText={setFullName}
            />

            <CustomInput
              label="Email"
              placeholder="Enter your email"
              value={signupEmail}
              onChangeText={setSignupEmail}
            />

            <CustomInput
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              value={dob}
              onChangeText={setDob}
            />

            <CustomInput
              label="Phone Number"
              placeholder="Enter phone number"
              value={phone}
              onChangeText={setPhone}
            />

            <CustomInput
              label="Set Password"
              placeholder="Enter password"
              value={signupPassword}
              onChangeText={setSignupPassword}
              secureTextEntry
            />

            <CustomButton title="Register" onPress={handleSignup} />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => setScreen('login')}>
                <Text style={styles.link}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.form}>
            <Text style={styles.logo}>🔵 Loginopium</Text>

            <Text style={styles.heading}>Sign in to your Account</Text>
            <Text style={styles.subtitle}>Enter your email and password to login</Text>

            <CustomInput
              label="Email"
              placeholder="Enter your email"
              value={loginEmail}
              onChangeText={setLoginEmail}
            />

            <CustomInput
              label="Password"
              placeholder="Enter your password"
              value={loginPassword}
              onChangeText={setLoginPassword}
              secureTextEntry
            />

            <TouchableOpacity style={styles.forgotContainer}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <CustomButton title="Log in" onPress={handleLogin} />

            <View style={styles.orContainer}>
              <View style={styles.line} />
              <Text style={styles.orText}>Or</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Continue with Facebook</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => setScreen('signup')}>
                <Text style={styles.link}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 30,
  },

  form: {
    paddingHorizontal: 28,
  },

  logo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2463EB',
    marginBottom: 45,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#171717',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 13,
    color: '#777777',
    marginBottom: 30,
  },

  inputContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    color: '#555555',
    marginBottom: 8,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 14,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },

  button: {
    height: 50,
    backgroundColor: '#2864E8',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },

  footerText: {
    fontSize: 13,
    color: '#777777',
  },

  link: {
    color: '#2864E8',
    fontSize: 13,
    fontWeight: '600',
  },

  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -5,
    marginBottom: 15,
  },

  forgotText: {
    color: '#2864E8',
    fontSize: 12,
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5E5',
  },

  orText: {
    paddingHorizontal: 15,
    color: '#777777',
  },

  socialButton: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  socialText: {
    color: '#333333',
    fontSize: 14,
  },
});

export default App;