import editors from './editors/index.js';
import addListeners from './addListeners/index.js';
import instructions from 'https://keshavsoft.github.io/declarative-instructions-single/json/v6/instructions.json' with {type: 'json'};

const showMainKeys = (inDefinitions) => {
    const definitions = JSON.parse(inDefinitions);

    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "mainKeySelect"
    });
};

const start = async () => {
    try {
        const editorInstances = await editors(instructions);

        showMainKeys(editorInstances?.instructionEditor?.value);

        addListeners(instructions, editorInstances);
    } catch (error) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = `Unable to initialize Monaco: ${error.message}`;
        }
        console.error(error);
    };
};

start();