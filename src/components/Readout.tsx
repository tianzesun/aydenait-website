// A one-line readout of short facts ("30 min · No commitment · NDA available").
// Each item carries its own small dot and stays whole, so on a narrow screen the line wraps between items and no
// line ever starts with a stray separator.
const Readout = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={`flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs uppercase tracking-widest text-muted ${className}`}>
    {items.map((item) => (
      <li key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
        <span aria-hidden="true" className="w-1 h-1 rounded-full bg-field" />
        {item}
      </li>
    ))}
  </ul>
);

export default Readout;
