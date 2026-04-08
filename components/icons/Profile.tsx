import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const Profile = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      stroke="#646464"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20.75 23.25a7.5 7.5 0 0 0-15 0"
    />
    <Path
      stroke="#646464"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.25 15.75a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
    />
    <Path
      stroke="#646464"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.25 25.75c6.904 0 12.5-5.596 12.5-12.5S20.154.75 13.25.75.75 6.346.75 13.25s5.596 12.5 12.5 12.5Z"
    />
  </Svg>
)
export default Profile;
