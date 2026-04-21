import React from 'react';
import dagre from 'dagre';
import { Node, Edge } from '@xyflow/react';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

// Not used directly, overridden in loop
const nodeWidth = 280;
const nodeHeight = 120;

export const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    // Determine dimensions based on node type & level
    let width = 144;
    let height = 144;
    
    if (node.type === 'Certificate') {
      const isAdvanced = node.data?.level === 'Advanced';
      width = isAdvanced ? 240 : 176;
      height = isAdvanced ? 128 : 96;
    }
    
    dagreGraph.setNode(node.id, { width, height });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    
    let width = 144;
    let height = 144;
    if (node.type === 'Certificate') {
      const isAdvanced = node.data?.level === 'Advanced';
      width = isAdvanced ? 240 : 176;
      height = isAdvanced ? 128 : 96;
    }

    return {
      ...node,
      targetPosition: 'top',
      sourcePosition: 'bottom',
      position: {
        x: nodeWithPosition.x - width / 2,
        y: nodeWithPosition.y - height / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};
