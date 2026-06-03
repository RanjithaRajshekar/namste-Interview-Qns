import ProgressBarNew from "./PrgressBarNew";
function ProgressBarNew1() {
  const bars = [5, 10, 20, 50, 80, 100];

  return (
    <>
      <h2>Progress Bar</h2>
      {bars.map((value) => (
        <ProgressBarNew key={value} progress={value} />
      ))}
    </>
  );
}
export default ProgressBarNew1;
