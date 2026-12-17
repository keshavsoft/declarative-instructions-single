import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = (instructionsSingle) => {
    const definitionsEditor = new MonacoEditor({
        elementId: 'definitionsEditor',
        language: 'json',
        value: JSON.stringify(instructionsSingle, null, 4)
    });

    return definitionsEditor.initialize();
};

export default startFunc;