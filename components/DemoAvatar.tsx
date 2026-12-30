export default function DemoAvatar({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 96 96" role="img" aria-label="Arif Rahman profile illustration" xmlns="http://www.w3.org/2000/svg">
    <rect width="96" height="96" fill="#a3e635" />
    <path d="M12 96c3-17 15-25 36-25s33 8 36 25H12Z" fill="#0a0a0a" />
    <path d="M38 72h20l-10 14L38 72Z" fill="#a3e635" />
    <path d="M40 61h16v15c0 5-16 5-16 0V61Z" fill="#b97845" />
    <circle cx="29" cy="43" r="6" fill="#c6864d" />
    <circle cx="67" cy="43" r="6" fill="#c6864d" />
    <path d="M30 34c0-13 7-21 18-21s18 8 18 21v12c0 14-8 23-18 23S30 60 30 46V34Z" fill="#c6864d" />
    <path d="M29 36c-2-17 7-27 19-27 13 0 21 9 19 27-5-8-10-11-18-11-8 0-14 3-20 11Z" fill="#0a0a0a" />
    <path d="M34 58c3 9 8 13 14 13s11-4 14-13c-4 3-9 5-14 5s-10-2-14-5Z" fill="#171717" />
    <circle cx="40" cy="43" r="2.4" fill="#0a0a0a" />
    <circle cx="56" cy="43" r="2.4" fill="#0a0a0a" />
    <path d="M36 37c3-2 6-2 8 0M52 37c2-2 5-2 8 0" fill="none" stroke="#0a0a0a" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M48 44v7c0 2-2 3-4 2" fill="none" stroke="#8a542f" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M42 57c4 3 8 3 12 0" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
  </svg>;
}
