import React, { useState, useEffect } from 'react';
import { TreeTable } from 'primereact/treetable';
import { Column } from 'primereact/column';
import { Checkbox } from 'primereact/checkbox';
import { NodeService } from './service/NodeService';
import { ClientPageRoot } from 'next/dist/client/components/client-page';

export default function CheckboxRowSelectionDemo() {
  const [nodes, setNodes] = useState([]);
  const [selectedNodeKeys, setSelectedNodeKeys] = useState(null);

  useEffect(() => {
    NodeService.getTreeTableNodes().then((data) => {
        console.log(data)
      setNodes(data);
    });
  }, []);

  const checkboxBodyTemplate = (node) => {
    if (node.children) {
      return (
        <Checkbox
          checked={selectedNodeKeys && selectedNodeKeys[node.key] ? true : false}
          onChange={(e) => {
            const value = e.checked ? true : false;
            console.log(node.data.name)
            console.log(selectedNodeKeys)
            console.log(value)
            const newSelectedNodeKeys = { ...selectedNodeKeys };
            if (value) {
              newSelectedNodeKeys[node.key] = value;
            } else {
              delete newSelectedNodeKeys[node.key];
            }
            setSelectedNodeKeys(newSelectedNodeKeys);
          }}
        />
      );
    }
    return null; // No checkbox for non-parent rows
  };

  return (
    <div className="card">
      <TreeTable
        value={nodes}
        // selectionMode="checkbox"
        selectionKeys={selectedNodeKeys}
        // onSelectionChange={handleSelectionChange}
        tableStyle={{ minWidth: '50rem' }}
        paginator rows={5} rowsPerPageOptions={[5, 10, 25]}
      >
        <Column body={checkboxBodyTemplate} style={{ width: '3rem' }} />
        <Column field="name" header="Name" filter expander filterPlaceholder="Filter by name"></Column>
        <Column field="size" header="Size" filter filterPlaceholder="Filter by size"></Column>
        <Column field="type" header="Type" filter filterPlaceholder="Filter by type"></Column>
      </TreeTable>
    </div>
  );
}
