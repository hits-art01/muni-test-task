import type { NodeType } from "@/types/node";

const BASE_URL = "http://localhost:5000/api";

export const fetchNodes = async (): Promise<NodeType[]> => {
  const response = await fetch(`${BASE_URL}/nodes`);

  if (!response.ok) {
    throw new Error("Failed to fetch nodes");
  }

  return response.json();
};
