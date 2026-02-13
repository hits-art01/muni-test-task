import { type NodeType } from "../types/node";
import { NodeCard } from "./NodeCard";

interface Props {
  nodes: NodeType[];
}

export const NodeList = ({ nodes }: Props) => {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {nodes.map((node) => (
        <NodeCard key={node.id} node={node} />
      ))}
    </div>
  );
};
