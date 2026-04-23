import Svg, { Path } from "react-native-svg";

type Props = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export default function HeartOutlineIcon({
  size = 24,
  color = "#FFFFFF",
  strokeWidth = 1.4,
}: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 20.25L10.8147 19.1707C6.60488 15.3533 3.82559 12.8274 3.82559 9.74564C3.82559 7.21975 5.80379 5.24976 8.32151 5.24976C9.74385 5.24976 11.109 5.91187 12 6.95003C12.891 5.91187 14.2561 5.24976 15.6784 5.24976C18.1961 5.24976 20.1744 7.21975 20.1744 9.74564C20.1744 12.8274 17.3951 15.3533 13.1853 19.1707L12 20.25Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
