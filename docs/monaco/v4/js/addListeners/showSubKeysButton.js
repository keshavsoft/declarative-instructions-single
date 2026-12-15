const startFunc = (specBase, editorInstances) => {
    const showSpecButton = document.getElementById("showSubKeysButtonId");

    showSpecButton.addEventListener("click", () => {
        const select = document.getElementById("mainKeySelect");
        const mainKeyJson = specBase[select.value];

        editorInstances.instructionEditor.setValue(JSON.stringify(mainKeyJson, null, 2));
    });
};

export default startFunc;