const fs = require('fs');

const pages = ['SalesHistory', 'Customers', 'Inventory', 'Locations', 'Dispatch', 'Tracking', 'Reception', 'Kanban', 'Services', 'Imports', 'Suppliers', 'Kardex', 'Staff'];

pages.forEach(p => {
  const content = `import React from 'react';

const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center h-full min-h-[400px]">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-slate-500">Esta pantalla está en construcción.</p>
    </div>
  </div>
);

export default function ${p}() { return <Placeholder title="${p}" />; }
`;
  fs.writeFileSync('src/pages/' + p + '.jsx', content);
});
