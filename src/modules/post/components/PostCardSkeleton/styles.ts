import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerLine: {
    width: 180,
    height: 22,
    borderRadius: 22,
  },
  cover: {
    width: "100%",
    aspectRatio: 1,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 8,
  },
  bodyLineShort: {
    width: 220,
    height: 26,
    borderRadius: 22,
  },
  bodyLineFull: {
    width: "100%",
    height: 22,
    borderRadius: 22,
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  actionPill: {
    width: 64,
    height: 30,
    borderRadius: 22,
  },
});
