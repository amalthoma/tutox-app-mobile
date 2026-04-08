import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const Academic = (props: SvgProps) => (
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
      d="M.75 22.625V3.875A3.125 3.125 0 0 1 3.875.75H19.5A1.25 1.25 0 0 1 20.75 2v22.5a1.25 1.25 0 0 1-1.25 1.25H3.875A3.125 3.125 0 0 1 .75 22.625Zm0 0A3.125 3.125 0 0 1 3.875 19.5H20.75"
    />
    <Path
      stroke="#646464"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m5.75 14.5 5-8.75 5 8.75M7.125 12h7.125"
    />
  </Svg>
)
export default Academic;