import { useEffect, useState } from "react";

function ProgressBarNew({ progress }) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  useEffect(() => {
    setTimeout(() => setAnimatedProgress(progress), 1000);
  }, [progress]);
  return (
    <>
      <div className="outer">
        <div
          className="inner"
          style={{
            transform: `translateX(${animatedProgress - 100}%)`,
            color: animatedProgress < 5 ? "black" : "white",
          }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemax="100"
          aria-valuemin="0"
        >
          {progress} %
        </div>
      </div>
    </>
  );
}
export default ProgressBarNew;
