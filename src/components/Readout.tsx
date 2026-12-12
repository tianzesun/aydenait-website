// A one-line readout of short facts ("30 min · No commitment · NDA available").
// Each item stays whole; on a narrow screen the line wraps between items, never inside one.
const Readout = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={`flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-muted ${className}`}>
    {items.map((item, i) => (
      <li key={item} className="whitespace-nowrap">
        {i > 0 && <span aria-hidden="true" className="mr-3">·</span>}
        {item}
      </li>
    ))}
  </ul>
);

export default Readout;
