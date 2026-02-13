interface Props {
  cpuUsage: number;
}

export const CpuWarning = ({ cpuUsage }: Props) => {
  if (cpuUsage <= 80) return null;

  return (
    <span className="text-red-500 text-sm font-bold animate-pulse">
      ⚠ High CPU
    </span>
  );
};
