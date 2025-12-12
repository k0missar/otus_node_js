import { jest, describe, it, expect } from '@jest/globals';
import { printTree } from './printtree.js';

const tree1 = { name: "A" };

const tree2 = {
    name: "A",
    items: [{ name: "B" }]
};

const tree3 = {
    name: "A",
    items: [{ name: "B" }, { name: "C" }]
};

const tree4 = {
    name: "A",
    items: [
        { name: "B", items: [{ name: "D" }, { name: "E" }] },
        { name: "C", items: [{ name: "F" }] }
    ]
};

const tree5 = { name: "A", items: [] };

const tree6 = {
    name: "root",
    items: [
        {
            name: "lvl1-1",
            items: [{ name: "lvl2-1" }, { name: "lvl2-2", items: [{ name: "lvl3-1" }] }]
        },
        { name: "lvl1-2" }
    ]
};

describe('printTree', () => {
    it('простое дерево #1', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        printTree(tree1);

        const expectedOutput1 = [
            "└── A"
        ];

        // Проверяем, что console.log вызывался с каждой строкой в правильном порядке
        expectedOutput1.forEach((line, index) => {
            expect(logSpy.mock.calls[index][0]).toBe(line);
        });

        logSpy.mockRestore();
    });

    it('простое дерево с дочерними элементами #2', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        printTree(tree2);

        const expectedOutput2 = [
            "└── A",
            " └── B"
        ];

        // Проверяем, что console.log вызывался с каждой строкой в правильном порядке
        expectedOutput2.forEach((line, index) => {
            expect(logSpy.mock.calls[index][0]).toBe(line);
        });

        logSpy.mockRestore();
    });

    it('простое дерево с дочерними элементами #3', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        printTree(tree3);

        const expectedOutput3 = [
            "└── A",
            " ├── B",
            " └── C"
        ];

        // Проверяем, что console.log вызывался с каждой строкой в правильном порядке
        expectedOutput3.forEach((line, index) => {
            expect(logSpy.mock.calls[index][0]).toBe(line);
        });

        logSpy.mockRestore();
    });

    it('сложное дерево #4', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        printTree(tree4);

        const expectedOutput4 = [
            "└── A",
            " ├── B",
            " │ ├── D",
            " │ └── E",
            " └── C",
            "  └── F"
        ];

        // Проверяем, что console.log вызывался с каждой строкой в правильном порядке
        expectedOutput4.forEach((line, index) => {
            expect(logSpy.mock.calls[index][0]).toBe(line);
        });

        logSpy.mockRestore();
    });

    it('простое дерево с пустым массивом #5', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        printTree(tree5);

        const expectedOutput5 = [
            "└── A"
        ];

        // Проверяем, что console.log вызывался с каждой строкой в правильном порядке
        expectedOutput5.forEach((line, index) => {
            expect(logSpy.mock.calls[index][0]).toBe(line);
        });

        logSpy.mockRestore();
    });

    it('очень сложное дерево #6', () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        printTree(tree6);

        const expectedOutput = [
            "└── root",
            " ├── lvl1-1",
            " │ ├── lvl2-1",
            " │ └── lvl2-2",
            " │  └── lvl3-1",
            " └── lvl1-2"
        ];

        // Проверяем, что console.log вызывался с каждой строкой в правильном порядке
        expectedOutput.forEach((line, index) => {
            expect(logSpy.mock.calls[index][0]).toBe(line);
        });

        logSpy.mockRestore();
    });
});