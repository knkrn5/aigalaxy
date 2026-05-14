import { store } from "../stores/store";
import {
  setRemainingSeconds,
  setFormattedRemainingTime,
  setRemainingTimeIntervalID,
  clearRemainingTimeInterval,
  resetRemainingTimeCalculatorStore,
} from "../stores/slices/remainingTimeSlice";
// import { useICnotificationMsgStore } from '../stores/notificationMsg/ICnotificationMsgStore.js';
// import { useRemainingTimeCalculatorStore } from '../stores/others/remainingTimeCalculatorStore';
// const dispatch = useDispatch();

interface RemainingTimePropsTypes {
  remainingSeconds: number;
  formattedRemainingTime: string;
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
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    const formattedTime = `${minutes}: ${seconds < 10 ? "0" : ""}${seconds} `;

    return {
      remainingSeconds: Math.floor(remainingTime / 1000),
      formattedRemainingTime: formattedTime,
    };
  };
}

export function remainingTimeCounter(expireTimeInSeconds: number, cooldownTime: number) {
  // Clear any existing interval, if exists
  //   const remainingTimeCounterinterval =
  //     useRemainingTimeCalculatorStore.getState().clearRemainingTimeInterval;
  //   if (typeof remainingTimeCounterinterval === 'function') {
  //     remainingTimeCounterinterval();
  //   }

  store.dispatch(clearRemainingTimeInterval());

  const remainingTimeCounterInnerFn = remainingTimeCalculator(expireTimeInSeconds);

  const remainingTimeCounterIntervalID = setInterval(() => {
    const { remainingSeconds, formattedRemainingTime } = remainingTimeCounterInnerFn();

    // useRemainingTimeCalculatorStore
    //   .getState()
    //   .setRemainingSeconds(Math.max(remainingSeconds - cooldownTime, 0));
    console.log("remainTime", formattedRemainingTime);
    store.dispatch(setRemainingSeconds(Math.max(remainingSeconds, 0)));
    store.dispatch(setFormattedRemainingTime(formattedRemainingTime));

    if (remainingSeconds <= 0) {
      // useICnotificationMsgStore.getState().setICnotificationMsg({
      //   info: 'OTP expired, Please resend',
      // });
      // useRemainingTimeCalculatorStore.getState().resetRemainingTimeCalculatorStore();
      store.dispatch(resetRemainingTimeCalculatorStore());
      clearInterval(remainingTimeCounterIntervalID);
    }
  }, 1000);

  //   useRemainingTimeCalculatorStore
  //     .getState()
  store.dispatch(setRemainingTimeIntervalID(remainingTimeCounterIntervalID));
}
