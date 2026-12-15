import leftEditor from './left/index.js';
import specEditor from './spec/index.js';

const startFunc = async (instructions) => {
    const [instructionEditor, spec] = await Promise.all([
        leftEditor(instructions),
        specEditor(instructions),
    ]);

    return { instructionEditor, spec };
};

export default startFunc;
