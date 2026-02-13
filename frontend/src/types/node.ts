export type NodeStatus = "online" | "offline" | "maintenance";

export interface NodeType {
  id: string;
  name: string;
  status: NodeStatus;
  cpuUsage: number;
  memoryUsage: number;
  timestamp: string;
}
