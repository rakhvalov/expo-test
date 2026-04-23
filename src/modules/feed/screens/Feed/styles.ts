import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  cardSpacer: {
    height: 16,
  },
  footer: {
    paddingVertical: 20,
    alignItems: "center",
  },
  skeletonList: {
    paddingTop: 8,
    gap: 16,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    paddingHorizontal: 24,
    gap: 8,
  },
});
