const startFunc = (instructionsSingle, editorInstances) => {
    const params = new URLSearchParams(window.location.search);
    const mainKey = params.get("mainKey")?.trim();
    if (!mainKey) return;

    const selectEl = document.getElementById("mainKeySelect");
    const showButton = document.getElementById("showSubKeysButtonId");
    if (!selectEl || !showButton) return;

    if (!Object.hasOwn(instructionsSingle, mainKey)) return;

    const hasOption = Array.from(selectEl.options).some(option => option.value === mainKey);
    if (!hasOption) return;

    selectEl.value = mainKey;

    if (editorInstances?.selectedJson) {
        showButton.click();
    };
};

export default startFunc;
