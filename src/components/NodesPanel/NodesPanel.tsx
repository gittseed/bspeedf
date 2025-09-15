import React from 'react';
import styled from '@emotion/styled';
import { NodeTypes } from '../../types';

// Styled components for the Nodes Panel
const PanelContainer = styled.div`
  background-color: #f8f8f8;
  border-right: 1px solid #ddd;
  padding: 15px;
  width: 250px;
  height: 100%;
  overflow-y: auto;
`;

const PanelTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 16px;
  color: #333;
`;

const NodeItem = styled.div`
  padding: 10px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 5px;
  margin-bottom: 10px;
  cursor: grab;
  display: flex;
  align-items: center;
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    border-color: #bbb;
  }
`;

const NodeIcon = styled.div`
  background-color: #e6f7ff;
  color: #1890ff;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
`;

// Interface for node types
interface NodeTypeInfo {
  type: NodeTypes;
  name: string;
  icon: string;
}

// Available node types
const nodeTypes: NodeTypeInfo[] = [
  {
    type: NodeTypes.TEXT,
    name: 'Text Message',
    icon: 'T',
  },
  // More node types can be added here in the future
];

// Nodes Panel component
const NodesPanel: React.FC = () => {
  // Handle drag start event
  const onDragStart = (event: React.DragEvent<HTMLDivElement>, nodeType: NodeTypes) => {
    // Set the data to be used when dropping the node
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <PanelContainer>
      <PanelTitle>Nodes Panel</PanelTitle>
      {nodeTypes.map((nodeType) => (
        <NodeItem
          key={nodeType.type}
          draggable
          onDragStart={(event) => onDragStart(event, nodeType.type)}
        >
          <NodeIcon>{nodeType.icon}</NodeIcon>
          <span>{nodeType.name}</span>
        </NodeItem>
      ))}
    </PanelContainer>
  );
};

export default NodesPanel;
