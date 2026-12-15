const startFunc = (editorInstances) => {
    const showSpecButton = document.getElementById("renderButtonId");

    showSpecButton.addEventListener("click", () => {
        const editorJson = editorInstances.definitions.getValue();

        console.log("editorJson : ", editorJson);
        window.ks.jsonToDom.appendToDom({
            jsonSpec: JSON.parse(editorJson),
            targetHtmlId: "renderDivId", appendPosition: "replace"
        })
    });
};

export default startFunc;