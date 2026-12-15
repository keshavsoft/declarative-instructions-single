import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (instructions) => {
    const definitionsEditor = new MonacoEditor({
        elementId: 'definitionsEditor',
        language: 'json',
        value: JSON.stringify(instructions, null, 4)
    });

    return definitionsEditor.initialize();
};

export default startFunc;
