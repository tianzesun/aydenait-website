// A one-line readout of short facts ("30 min · No commitment · NDA available").
// Each item carries its own small dot and stays whole, so on a narrow screen the line wraps between items and no
// line ever starts with a stray separator. The items are set as text and the lines balanced, so a wrap splits them
// evenly rather than leaving one fact alone on the last line. Centre it with `text-center`.
const Readout = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={`-mx-2.5 text-sm text-muted text-balance ${className}`}>
    {items.map((item) => (
      <li key={item} className="inline-flex items-center gap-2 mx-2.5 my-0.5 whitespace-nowrap">
        <span aria-hidden="true" className="w-1 h-1 rounded-full bg-accent" />
        {item}
      </li>
    ))}
  </ul>
);

export default Readout;
