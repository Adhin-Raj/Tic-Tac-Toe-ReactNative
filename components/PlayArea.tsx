import { WinPairs } from "@/constants";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import Card from "./Card";

export interface PlayAreaProps {
  handlePlayer: () => void;
  isX: boolean;
  id?: number;
  board: string[];
  setBoard: React.Dispatch<React.SetStateAction<string[]>>;
  handleWinner: (player: string) => void;
  winner: string;
}

export default function PlayArea({
  handlePlayer,
  isX,
  board,
  setBoard,
  handleWinner,
  winner,
}: PlayAreaProps) {
  const [winCheck, setWinCheck] = useState(false);

  const handleBoard = (id: number, isX: boolean) => {
    if (isX && board[id] === "") {
      setBoard((prev) => {
        const newBoard = [...prev];
        newBoard[id] = "X";

        return newBoard;
      });
    } else if (board[id] === "") {
      setBoard((prev) => {
        const newBoard = [...prev];
        newBoard[id] = "O";
        return newBoard;
      });
    }

    if (board[id] === "") {
      handlePlayer();
    }

    setWinCheck(!winCheck);
  };

  useEffect(() => {
    for (const [a, b, c] of WinPairs) {
      if (
        (board[a] === "X" && board[b] === "X" && board[c] === "X") ||
        (board[a] === "O" && board[b] === "O" && board[c] === "O")
      ) {
        handleWinner(board[a]);
        return Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: `${board[a]} is the winner . 🏆 Congrats!`,
          autoClose: 3,
        });
      }
    }

    if (board.every((item) => item !== "")) {
      handleWinner("Draw");
      return Toast.show({
        type: ALERT_TYPE.INFO,
        title: `Match is Draw`,
        autoClose: 3,
      });
    }
  }, [winCheck]);

  return (
    <View style={styles.playAreaContainer}>
      {Array.from({ length: 9 }, (_, index) => (
        <Card
          key={index}
          isX={isX}
          handleBoard={handleBoard}
          id={index}
          board={board}
          winner={winner}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  playAreaContainer: {
    borderWidth: 1,
    borderColor: "#515151",
    marginTop: 20,
    marginHorizontal: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 5,
  },
});
