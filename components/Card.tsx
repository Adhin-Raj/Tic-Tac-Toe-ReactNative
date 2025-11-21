import PlayerO from "@/assets/images/o.png";
import PlayerX from "@/assets/images/x.png";
import React from "react";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

interface CardProps {
  handleBoard: (id: number, isX: boolean) => void;
  isX: boolean;
  id: number;
  board: string[];
  winner: string;
}

export default function Card({
  handleBoard,
  isX,
  id,
  board,
  winner,
}: CardProps) {
  return (
    <TouchableOpacity
      disabled={winner === "X" || winner === "O"}
      style={styles.cardContainer}
      onPress={() => handleBoard(id, isX)}
    >
      {board[id] !== "" && (
        <Image
          source={board[id] === "X" ? PlayerX : PlayerO}
          style={{ width: 88, height: 80 }}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: "30%",
    margin: 5,
    backgroundColor: "#414141",
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    borderBlockColor: "#000",
    borderWidth: 1,
  },
});
