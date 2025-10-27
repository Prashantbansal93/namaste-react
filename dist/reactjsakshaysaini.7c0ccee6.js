// it will cretae a heading (elemtn) , it will have three parameters
// basically syntax of react
const parent = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "child"
    }, [
        React.createElement("h1", {}, "im an h1 tag"),
        React.createElement("h1", {}, "im an h1 tag")
    ]),
    React.createElement("div", {
        id: "child2"
    }, [
        React.createElement("h1", {}, "im an h1 tag"),
        React.createElement("h1", {}, "im an h1 tag")
    ])
]);
console.log(parent);
// we have to render our react inside root, where it can all dom manipulations
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

//# sourceMappingURL=reactjsakshaysaini.7c0ccee6.js.map
