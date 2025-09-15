import React, { useState, useEffect } from 'react';
import styled from '@emotion/styled';
import useFlowStore from '../../store/flowStore';

// Styled components for the Settings Panel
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

const FormGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #333;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  min-height: 100px;
  font-family: inherit;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #1890ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: #1890ff;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  font-size: 14px;
  
  &:hover {
    text-decoration: underline;
  }
`;

// Settings Panel component
const SettingsPanel: React.FC = () => {
  const { selectedNode, updateNodeText, setSelectedNode } = useFlowStore();
  const [localText, setLocalText] = useState<string>('');

  // Update local text when selected node changes
  useEffect(() => {
    if (selectedNode) {
      setLocalText(selectedNode.data.text || '');
    }
  }, [selectedNode]);

  // Handle text change
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setLocalText(newText);
    
    if (selectedNode) {
      updateNodeText(selectedNode.id, newText);
    }
  };

  // Handle back button click
  const handleBackClick = () => {
    setSelectedNode(null);
  };

  return (
    <PanelContainer>
      <BackButton onClick={handleBackClick}>← Back to Nodes Panel</BackButton>
      <PanelTitle>Node Settings</PanelTitle>
      
      {selectedNode && (
        <FormGroup>
          <Label htmlFor="nodeText">Message Text:</Label>
          <TextArea
            id="nodeText"
            value={localText}
            onChange={handleTextChange}
            placeholder="Enter your message here..."
          />
        </FormGroup>
      )}
    </PanelContainer>
  );
};

export default SettingsPanel;
