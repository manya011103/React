const heading = React.createElement("h1",{id : "heading"},"Hello World from React");//creating a react element
    const root = ReactDOM.createRoot(document.getElementById("root"));//creating a root
    root.render(heading);//rendering the heading inside the root