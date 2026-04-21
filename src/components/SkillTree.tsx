import React, { useMemo } from 'react';
import { 
  ReactFlow, 
  Background, 
  Controls, 
  Edge, 
  Node as FlowNode,
  MarkerType
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { SkillNodeData } from '../services/ai';
import { getLayoutedElements } from '../lib/layout';
import { nodeTypes } from './FlowNodes';

interface SkillTreeProps {
  data: SkillNodeData[];
}

export const SkillTree: React.FC<SkillTreeProps> = ({ data }) => {
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    const nodes: FlowNode[] = data.map((item) => ({
      id: item.id,
      type: item.type, // 'Course' or 'Certificate'
      position: { x: 0, y: 0 },
      data: {
        title: item.title,
        level: item.level,
        type: item.type,
      },
    }));

    const edges: Edge[] = [];
    data.forEach((item) => {
      if (item.dependsOn && item.dependsOn !== 'none' && item.dependsOn.trim() !== '') {
        // verify target exists
        const targetExists = data.some(d => d.id === item.dependsOn);
        if (targetExists) {
          edges.push({
            id: `e-${item.dependsOn}-${item.id}`,
            source: item.dependsOn,
            target: item.id,
            type: 'smoothstep',
            animated: false,
            style: { stroke: '#6366f1', strokeWidth: 3, strokeDasharray: '6', opacity: 0.6 },
          });
        }
      }
    });

    return getLayoutedElements(nodes, edges);
  }, [data]);

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        className="bg-slate-50"
      >
        <Background gap={24} size={2} color="#cbd5e1" />
        <Controls position="bottom-left" showInteractive={false} />
      </ReactFlow>
    </div>
  );
};
