import React, { useState } from 'react';
import styled from '@emotion/styled';
import './App.css';
import FlowBuilder from './components/FlowBuilder/FlowBuilder';
import NodesPanel from './components/NodesPanel/NodesPanel';
import SettingsPanel from './components/SettingsPanel/SettingsPanel';
import useFlowStore from './store/flowStore';

// Styled components for the App layout
const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
`;

const Header = styled.header`
  background-color: #1890ff;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  margin: 0;
  font-size: 20px;
`;

const SaveButton = styled.button`
  background-color: white;
  color: #1890ff;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

const Content = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden;
`;

const ErrorMessage = styled.div`
  background-color: #fff2f0;
  border: 1px solid #ffccc7;
  color: #ff4d4f;
  padding: 10px 15px;
  border-radius: 4px;
  margin-top: 10px;
  font-size: 14px;
`;

function App() {
  const { nodes, edges, selectedNode } = useFlowStore();
  const [error, setError] = useState<string | null>(null);

  // Validate and save the flow
  const handleSave = () => {
    // Clear previous errors
    setError(null);
    
    // Check if there are nodes in the flow
    if (nodes.length === 0) {
      setError('Flow cannot be empty. Please add at least one node.');
      return;
    }
    
    // If there's more than one node, check for empty target handles
    if (nodes.length > 1) {
      // Find nodes with empty target handles
      const nodesWithEmptyTargets = nodes.filter(node => {
        // Count incoming edges for this node
        const incomingEdges = edges.filter(edge => edge.target === node.id);
        return incomingEdges.length === 0;
      });
      
      // Exclude the first node (it's okay for the first node to have no incoming edges)
      const problematicNodes = nodesWithEmptyTargets.length > 1 ? 
        nodesWithEmptyTargets.slice(1) : [];
      
      if (problematicNodes.length > 0) {
        setError('Some nodes have empty target handles. Please connect all nodes properly.');
        return;
      }
    }
    
    // If validation passes, save the flow
    const flow = {
      nodes,
      edges,
    };
    
    // Save to localStorage for demonstration purposes
    localStorage.setItem('chatbotFlow', JSON.stringify(flow));
    alert('Flow saved successfully!');
    console.log('Saved flow:', flow);
  };

  return (
    <AppContainer>
      <Header>
        <Title>Chatbot Flow Builder</Title>
        <SaveButton onClick={handleSave}>Save Flow</SaveButton>
      </Header>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <Content>
        {selectedNode ? <SettingsPanel /> : <NodesPanel />}
        <FlowBuilder />
      </Content>
    </AppContainer>
  );
}

export default App;
