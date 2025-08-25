import { useEffect } from "react";

export default function Timer({ dispatch, secondRem }) {
  const min = Math.floor(secondRem / 60);
  const sec = Math.floor(secondRem % 60);
  useEffect(
    function () {
      const id = setInterval(function () {
        dispatch({ type: "tick" });
      }, 1000);

      return () => clearInterval(id);
    },
    [dispatch]
  );
  return (
    <div className="timer">
      {min < 10 ? `0${min}` : min}:{sec < 10 ? `0${sec}` : sec}
    </div>
  );
}
