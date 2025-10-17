import React from 'react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@c4/reactui"
import { PATTERN_STRING } from './inputOTPInterface';
interface props {
  value: string,
  setValue: React.Dispatch<React.SetStateAction<string>>,
  propValues: any,
}
export function InteractiveInputOTP({
  value,
  setValue,
  propValues,
}: props) {
  let patternKey : any =propValues.pattern
  return (
    <>
      <InputOTP
        disabled={propValues?.disabled}
        value={value}
        onChange={(val) => { setValue(val) }}
        maxLength={propValues?.maxLength}
        pattern={PATTERN_STRING[patternKey]} >
        <InputOTPGroup>
          {Array.from({ length: Math.ceil(propValues.maxLength / 2) }).map((_, i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {Array.from({
            length: propValues.maxLength - Math.ceil(propValues.maxLength / 2),
          }).map((_, j) => (
            <InputOTPSlot
              key={j + Math.ceil(propValues.maxLength / 2)}
              index={j + Math.ceil(propValues.maxLength / 2)} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </>
  )
}