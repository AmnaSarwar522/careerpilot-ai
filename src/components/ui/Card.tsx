type Props = {
  children: React.ReactNode;
};

export default function Card({ children }: Props) {
  return (
    <div className="rounded-2xl border border-[#252B42] bg-[#171C2D] p-6 hover:border-violet-500 hover:shadow-xl transition-all duration-300">
      {children}
    </div>
  );
}