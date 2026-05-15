import { store } from "../stores/store";
import {
  setRemainingSeconds,
  setFormattedRemainingTime,
  setRemainingTimeIntervalID,
  clearRemainingTimeInterval,
  resetRemainingTimeCalculatorStore,
} from "../stores/slices/remainingTimeSlice";

interface RemainingTimePropsTypes {
  remainingSeconds: number;
  formattedRemainingTime: string;
}

export function timeInSecondsFormatter(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function remainingTimeCalculator(expireTimeInSeconds: number) {
  const endTime = Date.now() + expireTimeInSeconds * 1000;

  return function (): RemainingTimePropsTypes {
    const now = Date.now();
    const remainingTime = endTime - now;

    if (remainingTime <= 0) {
      return {
        remainingSeconds: 0,
        formattedRemainingTime: "00: 00",
      };
    }

    //formatting the remaining time in minutes and seconds
    const remainingSeconds = Math.floor(remainingTime / 1000);
    // const minutes = Math.floor(remainingSeconds / 60);
    // const seconds = remainingSeconds % 60;
    // const formattedTime = `${minutes}: ${seconds < 10 ? "0" : ""}${seconds} `;
    const formattedTime = timeInSecondsFormatter(remainingSeconds);

    return {
      remainingSeconds: Math.floor(remainingTime / 1000),
      formattedRemainingTime: formattedTime,
    };
  };
}

export function remainingTimeCounter(expireTimeInSeconds: number) {
  // Clear any existing interval, if exists
  store.dispatch(clearRemainingTimeInterval());
  const remainingTimeCounterInnerFn = remainingTimeCalculator(expireTimeInSeconds);

  const remainingTimeCounterIntervalID = setInterval(() => {
    const { remainingSeconds, formattedRemainingTime } = remainingTimeCounterInnerFn();

    console.log("remainTime", formattedRemainingTime);
    store.dispatch(setRemainingSeconds(Math.max(remainingSeconds, 0)));
    store.dispatch(setFormattedRemainingTime(formattedRemainingTime));

    if (remainingSeconds <= 0) {
      // useICnotificationMsgStore.getState().setICnotificationMsg({
      //   info: 'OTP expired, Please resend',
      // });
      store.dispatch(resetRemainingTimeCalculatorStore());
      clearInterval(remainingTimeCounterIntervalID);
    }
  }, 1000);

  store.dispatch(setRemainingTimeIntervalID(remainingTimeCounterIntervalID));
}
