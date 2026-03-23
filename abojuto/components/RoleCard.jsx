import { Pressable, StyleSheet, Text } from "react-native";

export default function RoleCard({
  label,
  icon: Icon,
  iconName,
  iconSize = 20,
  selected,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, selected && styles.cardSelected]}
    >
      <Icon
        name={iconName}
        size={iconSize}
        color={selected ? "#2E6B50" : "white"}
      />
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2E6B50",
    borderRadius: 10,
    flexDirection: "column",
    width: 70,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderWidth: 2.5,
    borderColor: "white",
  },
  cardSelected: {
    backgroundColor: "white",
    borderColor: "#2E6B50",
  },
  label: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 4,
  },
  labelSelected: {
    color: "#2E6B50",
  },
});
