const startFunc = (specEditor) => {
    const showSpecButton = document.getElementById("buildButtonId");
    console.log("showSpecButton : ", showSpecButton);

    showSpecButton.addEventListener("click", () => {
        const spec = specEditor.getValue();

        console.log("spec : ", spec);

    });
};

export default startFunc;