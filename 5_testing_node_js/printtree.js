const data = {
    name: 1,
    items: [
        {
            name: 2,
            items: [{ name: 3 }, { name: 4 }],
        },
        {
            name: 5,
            items: [{ name: 6 }],
        },
    ],
};

function printTree(node, prefix = "", isLast = true) {
    const branch = isLast ? "└── " : "├── ";
    console.log(prefix + branch + node.name);

    if (node.items) {
        const newPrefix = prefix + (isLast ? " " : "│ ");
        node.items.forEach((child, index) => {
            const last = index === node.items.length - 1;
            printTree(child, newPrefix, last);
        });
    }
}

console.log(printTree(data));

export { printTree };