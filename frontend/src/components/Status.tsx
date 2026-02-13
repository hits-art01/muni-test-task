import { type NodeStatus } from "../types/node";

interface Props {
  status: NodeStatus;
}

export const Status = ({ status }: Props) => {
  const baseStyle =
    "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider";

  const styles = {
    online: "bg-emerald-500/20 text-emerald-400",
    offline: "bg-red-500/20 text-red-400",
    maintenance: "bg-yellow-500/20 text-yellow-400",
  };

  return <span className={`${baseStyle} ${styles[status]}`}>{status}</span>;
};
