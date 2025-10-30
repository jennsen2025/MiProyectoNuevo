import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

export default function CustomButton({ title, onPress, variant = "primary" }: Props) {
  const styles = getStyles(variant);
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonTitle}>{title}</Text>
    </TouchableOpacity>
  );
}

const getStyles = (variant: "primary" | "secondary") =>
  StyleSheet.create({
    button: {
      width: 250,
      alignItems: "center",
      padding: 12,
      borderRadius: 10,
      marginVertical: 10,
      backgroundColor: variant === "primary" ? "#4338ca" : "#cbd5e1",
    },
    buttonTitle: {
      color: variant === "primary" ? "#fff" : "#0f172a",
      fontWeight: "bold",
      fontSize: 16,
    },
  });
