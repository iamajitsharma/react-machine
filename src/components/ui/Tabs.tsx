interface HeaderProps {
  id: string;
  title: string;
}

interface TabHeaderProps {
  headers: HeaderProps[];
  isActive: number;
  onTabChange: (index: number) => void;
}

interface TabContentProps {
  children: React.ReactNode;
  className?: string;
}

export function TabHeader({ headers, onTabChange, isActive }: TabHeaderProps) {
  return (
    <div>
      <ul className="flex w-full justify-between gap-x-2">
        {headers.map((tab, index) => (
          <li
            key={tab.id}
            onClick={() => onTabChange(index)}
            className={`cursor-pointer flex items-center justify-center font-medium px-4 py-2  text-white rounded w-1/3 ${
              isActive === index ? "bg-cyan-600" : "bg-blue-950"
            }`}
          >
            <p>{tab.title}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TabContent({ children, className }: TabContentProps) {
  return <div className={`py-4 ${className}`}>{children}</div>;
}
