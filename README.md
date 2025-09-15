# Chatbot Flow Builder

A simple, extensible chatbot flow builder created with React and ReactFlow. This application allows users to create chatbot flows by connecting multiple message nodes together to define the conversation flow.

## Live Demo

[View the live demo](#) <!-- Replace with your deployment URL once deployed -->

## Features

### Text Node
- Support for Text Message nodes in the flow
- Multiple Text Nodes can be added to a single flow
- Nodes are added via drag and drop from the Nodes Panel


### Nodes Panel
- Houses all types of nodes supported by the flow builder
- Currently supports Text Message nodes
- Designed to be extensible for adding more node types in the future

### Edge Connections
- Connect two nodes together to define the flow
- Source handles can only have one outgoing edge
- Target handles can have multiple incoming edges

### Settings Panel
- Replaces the Nodes Panel when a node is selected
- Provides a text field to edit the content of the selected Text Node

### Save Functionality
- Save button to persist the flow
- Validation to ensure proper connections between nodes
- Error messages for invalid flows

## Technology Stack

- React with TypeScript
- [ReactFlow](https://reactflow.dev/) for the flow builder interface
- Zustand for state management
- Emotion for styled components

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```
   git clone <repository-url>
   cd chatbot-flow-builder
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Start the development server
   ```
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser

## Building for Production

```
npm run build
```

This creates an optimized production build in the `build` folder that can be deployed.

## Project Structure

```
src/
  ├── components/
  │   ├── FlowBuilder/     # Main flow builder component
  │   ├── Nodes/           # Custom node components
  │   ├── NodesPanel/      # Panel for available nodes
  │   └── SettingsPanel/   # Panel for node settings
  ├── store/               # State management
  ├── types/               # TypeScript type definitions
  ├── App.tsx              # Main application component
  └── index.tsx            # Entry point
```

## Future Enhancements

- Support for additional node types (e.g., Input, Condition, API Call)
- Node grouping and organization features
- Import/export functionality for flows
- User authentication and cloud storage for flows
- Preview mode to test the chatbot flow

## License

MIT
