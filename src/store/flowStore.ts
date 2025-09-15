import { create } from 'zustand';
import { 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges, 
  Connection, 
  EdgeChange, 
  NodeChange 
} from 'reactflow';
import { CustomNode, FlowState } from '../types';

// Create the flow store using Zustand
const useFlowStore = create<FlowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  
  // Update nodes based on changes
  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  
  // Update edges based on changes
  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  
  // Connect nodes with edges
  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
  },
  
  // Set nodes
  setNodes: (nodes: CustomNode[]) => {
    set({ nodes });
  },
  
  // Set edges
  setEdges: (edges: any[]) => {
    set({ edges });
  },
  
  // Update node text
  updateNodeText: (nodeId: string, text: string) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              text,
            },
          };
        }
        return node;
      }),
    });
  },
  
  // Set selected node
  setSelectedNode: (node: CustomNode | null) => {
    set({ selectedNode: node });
  },
}));

export default useFlowStore;
