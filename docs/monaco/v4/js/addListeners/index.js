import showSubKeysButton from "./showSubKeysButton.js";
import buildButtonId from "./buildButtonId.js";

// import renderButtonId from "./renderButtonId.js";

const startFunc = (specBase, editorInstances) => {

    showSubKeysButton(specBase, editorInstances);
    // renderButtonId(editorInstances);
    buildButtonId(editorInstances?.instructionEditor);
};

export default startFunc;
