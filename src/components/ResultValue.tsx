import Icon from "./Icon";

// A result value from src/data/projects.ts. "21.3% → 2.3%" in the data is drawn with an arrow icon but reads
// "21.3% to 2.3%", since screen readers otherwise announce "rightwards arrow" in the middle of the number.
const ResultValue = ({ value }: { value: string }) => {
  const [from, to] = value.split(" → ");
  if (to === undefined) return <>{value}</>;
  return (
    <>
      {from}
      <Icon name="arrowRight" className="inline-block w-[0.6em] h-[0.6em] mx-[0.15em] align-middle text-muted" />
      <span className="sr-only"> to </span>
      {to}
    </>
  );
};

export default ResultValue;
