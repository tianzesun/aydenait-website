// A result value from src/data/projects.ts. "21.3% → 2.3%" shows the arrow but reads "21.3% to 2.3%",
// since screen readers otherwise announce "rightwards arrow" in the middle of the number.
const ResultValue = ({ value }: { value: string }) => {
  const [from, to] = value.split(" → ");
  if (to === undefined) return <>{value}</>;
  return (
    <>
      {from}
      <span aria-hidden="true"> → </span>
      <span className="sr-only"> to </span>
      {to}
    </>
  );
};

export default ResultValue;
