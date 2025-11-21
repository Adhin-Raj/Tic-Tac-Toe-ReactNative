import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface CustomButtonProps {
  btnLabel: string;
  btnBg: string;
  handleFun: () => void;
}

export default function CustomButton({
  btnBg,
  btnLabel,
  handleFun,
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.customBtn, { backgroundColor: btnBg }]}
      onPress={handleFun}
    >
      <Text style={styles.btnText}>{btnLabel}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  customBtn: {
    alignSelf: "center",
    borderRadius: 4,
    paddingBlock: 10,
    paddingHorizontal: 15,
    marginTop: 16,
  },
  btnText: {
    color: "#070707ff",
    fontFamily: "bold",
  },
});
