    
    const parent =React.createElement("div",{id:"parent"},
        React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"Hello from h1"),React.createElement("h2",{},"Hello from h2")]));
    
    const heading = React.createElement("h1", {id: "title"}, "Hello from React!");//create element takes 
    // 3 arguments(tag, props, children) tag means html tag here h1, props means attributes like id, 
    // className etc. children means inner text or inner html
    const root = ReactDOM.createRoot(document.getElementById("root")); //createRoot is used to create 
    // a root for rendering react elements. It takes one argument which is the
    //  html element where we want to render our react element
    root.render(parent);