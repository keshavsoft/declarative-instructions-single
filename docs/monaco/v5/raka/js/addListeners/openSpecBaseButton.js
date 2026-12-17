const startFunc = (editorInstances) => {
    const openButton = document.getElementById("openTemplateKeyButtonId");
    if (!openButton) return;

    openButton.addEventListener("click", () => {
        try {
            const selectedJson = JSON.parse(editorInstances?.selectedJson?.getValue() || "{}");
            const templateKey = selectedJson?.templateKey?.trim();
            if (!templateKey) return;

            const url = `https://keshavsoft.github.io/declarative-spec/monaco/v17/raka/?mainKey=${encodeURIComponent(templateKey)}`;
            window.open(url, "_blank", "noopener");
        } catch (error) {
            console.error(error);
        }
    });
};

export default startFunc;