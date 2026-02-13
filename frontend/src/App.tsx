import { useState } from "react";
import { useNodes } from "./hooks/useNodes";
import { NodeList } from "./components/NodeList";

function App() {
  const { nodes, loading } = useNodes(5000);
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  const filteredNodes = showOnlineOnly
    ? nodes.filter((node) => node.status === "online")
    : nodes;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-cyan-400">
            Node Monitor Dashboard
          </h1>

          <button
            onClick={() => setShowOnlineOnly(!showOnlineOnly)}
            className="
              px-4 py-2 rounded-lg
              bg-cyan-500/20
              border border-cyan-400
              text-cyan-300
              hover:bg-cyan-500/40
              transition
            "
          >
            {showOnlineOnly ? "Show All" : "Show Online Only"}
          </button>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : (
          <NodeList nodes={filteredNodes} />
        )}
      </div>
    </div>
  );
}

export default App;
