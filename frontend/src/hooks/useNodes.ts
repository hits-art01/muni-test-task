import { useEffect, useState } from "react";
import { fetchNodes } from "../api/nodesApi";
import { type NodeType } from "../types/node";

export const useNodes = (refreshInterval = 5000) => {
  const [nodes, setNodes] = useState<NodeType[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNodes = async () => {
    try {
      const data = await fetchNodes();
      setNodes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNodes();
    const interval = setInterval(loadNodes, refreshInterval);

    return () => clearInterval(interval);
  }, []);

  return { nodes, loading };
};
