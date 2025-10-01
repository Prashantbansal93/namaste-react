// it will cretae a heading (elemtn) , it will have three parameters
    // basically syntax of react
const heading = 
React.createElement("h1" , 
    { id : "heading" , xyz : "abc"} ,
     "hello world from react ! "
    );

    console.log(heading);
// we have to render our react inside root, where it can all dom manipulations
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);