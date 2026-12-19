import leftEditor from './left/index.js';
import columnsEditor from './columns/index.js';

const startFunc = async (instructionsSingle) => {
    const [definitions, selectedJson] = await Promise.all([
        leftEditor(instructionsSingle),
        columnsEditor()
    ]);

    return { definitions, selectedJson };
};

export default startFunc;
