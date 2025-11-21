import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomButton from "./CustomButton";
import PlayArea from "./PlayArea";
import Result from "./Result";

export default function Home() {
  const [isX, setIsX] = useState(false);
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [winner, setWinner] = useState("");

  const handlePlayer = () => {
    setIsX(!isX);
  };

  const handleWinner = (player: string) => {
    setWinner(player);
  };

  const handleReset = () => {
    setBoard(["", "", "", "", "", "", "", "", ""]);
    setWinner("");
  };

  return (
    <View>
      <Text style={styles.mainTitle}>Tic-Tac-Toe</Text>
      <Text style={styles.playerText}>
        Player{" "}
        <Text style={isX ? { color: "#1f6adbff" } : { color: "#ff2828ff" }}>
          {isX ? "X" : "O"}
        </Text>
        's Turn
      </Text>
      <PlayArea
        setBoard={setBoard}
        board={board}
        handlePlayer={handlePlayer}
        isX={isX}
        handleWinner={handleWinner}
        winner={winner}
      />
      {board.some((item) => item !== "") && (
        <CustomButton
          btnLabel="Reset"
          btnBg="#00d9ffff"
          handleFun={handleReset}
        />
      )}
      {winner && <Result winner={winner} />}
    </View>
  );
}

const styles = StyleSheet.create({
  mainTitle: {
    fontSize: 30,
    color: "#FFFFFF",
    textAlign: "center",
    fontFamily: "bold",
    marginTop: 10,
  },
  playerText: {
    color: "#5be96eaf",
    fontSize: 20,
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#ffffffff",
    alignSelf: "center",
    paddingHorizontal: 10,
    marginBlock: 20,
    fontFamily: "regular",
    borderRadius: 4,
  },
});
