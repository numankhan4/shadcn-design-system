import { PATTERN_STRING } from "./inputOTPInterface"

interface props {
  value: string,
  propValues: any,
}
export function interactiveInputOTPCodeString ({
  value,
  propValues,
}: props){
     let patternKey : any =propValues.pattern
    return `<InputOTP disabled={${propValues?.disabled}} value={${value || ""}} maxLength={${propValues?.maxLength}} pattern={${PATTERN_STRING[patternKey]}}>\n <InputOTPGroup>\n${Array.from({ length: Math.ceil(propValues.maxLength / 2) }).map((_, i) => (`   <InputOTPSlot key={${i}} index={${i}} />\n`))?.join("")}</InputOTPGroup>
  <InputOTPSeparator />\n<InputOTPGroup>\n${Array.from({
                  length: propValues.maxLength - Math.ceil(propValues.maxLength / 2),
                }).map((_, j) => (`   <InputOTPSlot key={${j + Math.ceil(propValues.maxLength / 2)}} index={${j + Math.ceil(propValues.maxLength / 2)}} />\n`
                )).join("")}\n</InputOTPGroup>
</InputOTP>`
}