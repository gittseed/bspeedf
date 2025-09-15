import { Node, Edge } from 'reactflow';

// Custom node data type
export interface NodeData {
  text: string;
}

// Custom node types
export enum NodeTypes {
  TEXT = 'textNode',
}

// Extended Node type with our custom data
export type CustomNode = Node<NodeData>;

// Flow state type
export interface FlowState {
  nodes: CustomNode[];
  edges: Edge[];
  selectedNode: CustomNode | null;
  setNodes: (nodes: CustomNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onConnect: (connection: any) => void;
  updateNodeText: (nodeId: string, text: string) => void;
  setSelectedNode: (node: CustomNode | null) => void;
}
