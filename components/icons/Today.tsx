import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const Today = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      stroke="#6F6F6F"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.75}
      d="M4.624 8.373a7.498 7.498 0 0 1 14.996 0c0 8.748 3.75 11.247 3.75 11.247H.874s3.75-2.5 3.75-11.247ZM9.998 24.619a2.425 2.425 0 0 0 4.249 0"
    />
  </Svg>
)
export default Today;
