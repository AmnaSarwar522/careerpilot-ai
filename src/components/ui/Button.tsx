type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export default function Button({ children, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 transition-all duration-300 font-semibold text-white shadow-lg hover:scale-105"
    >
      {children}
    </button>
  );
}