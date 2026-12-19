import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import selectMainKeyFromParams from './selectMainKeyFromParams.js';
import instructionsSingle from 'https://keshavsoft.github.io/declarative-instructions-single/json/v7/instructions.json' with {type: 'json'};

const showMainKeys = (instructionsSingle) => {
    const keys = Object.keys(instructionsSingle);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "mainKeySelect"
    });
};

const start = async () => {
    try {
        const editorInstances = await editors(instructionsSingle);

        showMainKeys(instructionsSingle);

        addListeners(instructionsSingle, editorInstances);

        selectMainKeyFromParams(instructionsSingle, editorInstances);
    } catch (error) {
        console.error(error);
    };
};

start().then();