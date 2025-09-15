import React, { useRef, useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  ReactFlowProvider,
  NodeTypes as ReactFlowNodeTypes,
  useReactFlow,
  Node,
} from 'reactflow';
import 'reactflow/dist/style.css';
import styled from '@emotion/styled';
import TextNode from '../Nodes/TextNode';
import useFlowStore from '../../store/flowStore';
import { NodeTypes, NodeData, CustomNode } from '../../types';

// Styled components for the Flow Builder
const FlowContainer = styled.div`
  flex: 1;
  height: 100%;
`;

// Define node types mapping
const nodeTypes: ReactFlowNodeTypes = {
  [NodeTypes.TEXT]: TextNode,
};

// Flow Builder component (inner component with ReactFlow hooks)
const FlowBuilderInner: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { project } = useReactFlow();
  
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setNodes,
    setSelectedNode,
  } = useFlowStore();

  // Handle node click to select a node
  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNode(node as CustomNode);
    },
    [setSelectedNode]
  );

  // Handle background click to deselect nodes
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  // Handle drop event to add new nodes
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (reactFlowWrapper.current) {
        const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
        const type = event.dataTransfer.getData('application/reactflow') as NodeTypes;
        
        // Check if the dropped element is valid
        if (typeof type === 'undefined' || !type) {
          return;
        }

        const position = project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        // Create a new node
        const newNode: CustomNode = {
          id: `node_${Date.now()}`,
          type,
          position,
          data: { text: '' },
        };

        // Add the new node to the flow
        setNodes([...nodes, newNode]);
      }
    },
    [nodes, project, setNodes]
  );

  // Handle drag over event
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <FlowContainer ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </FlowContainer>
  );
};

// Flow Builder wrapper component with ReactFlow provider
const FlowBuilder: React.FC = () => {
  return (
    <ReactFlowProvider>
      <FlowBuilderInner />
    </ReactFlowProvider>
  );
};

export default FlowBuilder;
