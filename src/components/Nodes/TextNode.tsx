import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import styled from '@emotion/styled';
import { NodeData } from '../../types';

// Styled components for the Text Node
const NodeContainer = styled.div`
  padding: 10px;
  border-radius: 5px;
  background: white;
  border: 1px solid #ddd;
  width: 200px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
`;

const NodeHeader = styled.div`
  padding-bottom: 5px;
  border-bottom: 1px solid #eee;
  font-weight: bold;
  display: flex;
  align-items: center;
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
  margin-right: 8px;
`;

const NodeContent = styled.div`
  padding: 10px 0;
  color: #333;
  font-size: 14px;
  word-break: break-word;
`;

// Text Node component
const TextNode: React.FC<NodeProps<NodeData>> = ({ data, selected }) => {
  return (
    <NodeContainer style={{ borderColor: selected ? '#1890ff' : '#ddd' }}>
      {/* Target handle - can have multiple incoming connections */}
      <Handle
        type="target"
        position={Position.Top}
        style={{ background: '#555' }}
      />
      
      <NodeHeader>
        <NodeIcon>T</NodeIcon>
        <span>Text Message</span>
      </NodeHeader>
      
      <NodeContent>
        {data.text || 'Add your message here...'}
      </NodeContent>
      
      {/* Source handle - can only have one outgoing connection */}
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ background: '#555' }}
      />
    </NodeContainer>
  );
};

export default memo(TextNode);
