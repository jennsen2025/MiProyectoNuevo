import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useState } from "react";

type Props = {
  type?: 'text' | 'email' | 'password';
  value: string;
  placeholder: string;
  onChange: (text: string) => void;
};

export default function CustomInput({ type = 'text', value, placeholder, onChange }: Props) {
  const [isSecure, setIsSecure] = useState(type === 'password');

  return (
    <View style={styles.wrapper}>
      <View style={styles.inputContainer}>
        {type === 'email' && <MaterialIcons name="mail-outline" size={20} color="#fff" />}
        {type === 'password' && <Ionicons name="lock-closed" size={20} color="#fff" />}
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#ccc"
          value={value}
          onChangeText={onChange}
          secureTextEntry={isSecure}
          style={styles.input}
        />
        {type === 'password' && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            <Ionicons name={isSecure ? 'eye' : 'eye-off'} size={22} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%', alignItems: 'center', marginVertical: 10 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    width: 200,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  input: { flex: 1, color: '#fff', paddingVertical: 10, paddingHorizontal: 10 },
});
