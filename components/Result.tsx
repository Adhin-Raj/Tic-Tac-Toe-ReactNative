import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface ResultProps {
  winner: string;
}

export default function Result({ winner }: ResultProps) {
  return (
    <View style={styles.resultContainer}>
      {winner.length > 1 ? (
        <Text style={styles.resultText}>Draw...!</Text>
      ) : (
        <Text style={styles.resultText}>{winner} is the Winner...!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  resultContainer: {
    backgroundColor: "#032b66ff",
    alignSelf: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  resultText: {
    color: "rgba(72, 255, 0, 1)",
    textAlign: "center",
    fontFamily: "regular",
  },
});
