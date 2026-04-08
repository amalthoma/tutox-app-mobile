import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const Home = (props: SvgProps) => (
  <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      stroke="#6625CA"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M16.54 25.75V15.223a1.316 1.316 0 0 0-1.316-1.315H9.961a1.316 1.316 0 0 0-1.316 1.315V25.75"
    />
    <Path
      stroke="#6625CA"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M.75 11.276a2.632 2.632 0 0 1 .933-2.01l9.21-7.894a2.632 2.632 0 0 1 3.398 0l9.21 7.893a2.631 2.631 0 0 1 .934 2.01v11.843a2.632 2.632 0 0 1-2.632 2.632H3.382A2.632 2.632 0 0 1 .75 23.118V11.276Z"
    />
  </Svg>
)
export default Home
