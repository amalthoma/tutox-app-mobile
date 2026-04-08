import React from 'react';
import Svg, { Path } from 'react-native-svg';

type IconProps = {
  size?: number;
  color?: string;
};

const MobileIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#455A64",
}) => {
  return (
    <Svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 15 21"
      fill="none"
    >
      <Path
        d="M12 1H2.83333C1.82081 1 1 1.82081 1 2.83333V17.5C1 18.5125 1.82081 19.3333 2.83333 19.3333H12C13.0125 19.3333 13.8333 18.5125 13.8333 17.5V2.83333C13.8333 1.82081 13.0125 1 12 1Z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default MobileIcon;