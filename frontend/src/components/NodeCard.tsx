import { type NodeType } from "../types/node";
import { Status } from "./Status";
import { CpuWarning } from "./CpuWarning";

interface Props {
  node: NodeType;
}

export const NodeCard = ({ node }: Props) => {
  const isOffline = node.status === "offline";
  const isHighCpu = node.cpuUsage > 80;

  return (
    <div
      className={`
        p-6 rounded-xl transition-all duration-300
        bg-gray-900
        border
        ${isOffline ? "border-red-600" : "border-cyan-500/40"}
        ${isHighCpu ? "shadow-[0_0_20px_rgba(255,0,0,0.4)]" : "shadow-[0_0_20px_rgba(0,255,255,0.2)]"}
        hover:scale-[1.02]
      `}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-cyan-400">{node.name}</h2>
        <Status status={node.status} />
      </div>

      <div className="space-y-2 text-gray-300 text-sm">
        <div>
          CPU:{" "}
          <span
            className={`font-semibold ${
              isHighCpu ? "text-red-500" : "text-cyan-400"
            }`}
          >
            {node.cpuUsage}%
          </span>
        </div>

        <CpuWarning cpuUsage={node.cpuUsage} />

        <div>
          Memory:{" "}
          <span className="text-cyan-400 font-semibold">
            {node.memoryUsage} GB
          </span>
        </div>

        <div className="text-xs text-gray-500 mt-2">
          {new Date(node.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};
