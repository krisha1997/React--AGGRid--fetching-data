import './App.css';
import { useState, useRef,useMemo,useEffect } from 'react';
import 'smart-webcomponents-react/source/styles/smart.default.css';
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { ModuleRegistry, AllCommunityModule, themeBalham }from 'ag-grid-community';
import { provideGlobalGridOptions } from 'ag-grid-community';
import { themeQuartz } from 'ag-grid-community';

// to use myTheme in an application, pass it to the theme grid option
const myTheme = themeQuartz
	.withParams({
        browserColorScheme: "light",
        headerFontSize: 14
    });

// Mark all grids as using legacy themes
provideGlobalGridOptions({
    theme: "legacy",
});

// Register the required feature modules with the Grid
    
ModuleRegistry.registerModules([ AllCommunityModule ]);


function App() {
  const [rowData, setRowData] = useState([]);  
  const gridRef = useRef<AgGridReact>(null);

   const columnDefs = useMemo(() => [
    {  field: "make" , sort: "asc" , filter: true },
    {  field: "model", sort: "desc", filter: true },
    {  field: "price",
        // Return a formatted string for this column
        valueFormatter: (params) => { return '£' + params.value.toLocaleString(); } , sort: "asc",filter: true },
    { field: "date", sort: "asc", filter: true }], []);

    const myTheme = themeBalham.withParams({ accentColor: 'red' });

  
  useEffect(() => {
        fetch('http://localhost:3000/api/products') // Adjust the URL if needed
        .then(res => res.json())
        .then(data => setRowData(data))
        .catch(err => console.error('Error fetching data:', err));
  }, []);

  return (
    <div className="App">
      <h1 style={{textAlign: "center"}}>React-App</h1>
      <div className="ag-theme-alpine" style={ {height: '400px', width: '600px'} }>
      <AgGridReact
            ref={gridRef}
            theme={myTheme}
            columnDefs ={columnDefs}
            rowData={rowData}
            pagination={true}
            paginationPageSize={10}
            sortable={true}
            filter={true}
        ></AgGridReact>
      </div>
    </div>
    
  )
}

export default App
