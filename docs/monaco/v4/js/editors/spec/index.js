import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (instructions) => {
    const specEditor = new MonacoEditor({
        elementId: 'specEditor',
        language: 'json',
        value: "spec from instruction"
    });

    return specEditor.initialize();
};

export default startFunc;
