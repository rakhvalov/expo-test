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
  authorName: {
    flex: 1,
  },
  coverWrapper: {
    position: "relative",
  },
  cover: {
    width: "100%",
    aspectRatio: 1,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 6,
  },
  preview: {
    marginTop: 2,
  },
  previewWrapper: {
    position: "relative",
  },
  previewMeasure: {
    position: "absolute",
    left: 0,
    right: 0,
    opacity: 0,
  },
  showMoreOverlay: {
    position: "absolute",
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    height: 21,
  },
  showMoreFade: {
    width: 32,
    height: 21,
  },
  showMoreButton: {
    paddingLeft: 2,
    paddingRight: 0,
    height: 21,
    justifyContent: "center",
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  paidSkeleton: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 8,
  },
  paidSkeletonTop: {
    width: 164,
    height: 26,
    borderRadius: 22,
  },
  paidSkeletonBottom: {
    width: "100%",
    height: 40,
    borderRadius: 22,
  },
});
