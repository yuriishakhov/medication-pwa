// Require TargetableReactComponent
const { Targetables } = require('@magento/pwa-buildpack');

module.exports = targets => {

    // Initialize TargetableReactComponent
    const targetables = Targetables.using(targets);

    // Create a TargetableReactComponent linked to the `main.js` file
    const MainComponent = targetables.reactComponent(
        '@magento/venia-ui/lib/components/Main/main.js'
    );

    // Create a TargetableReactComponent linked to the `medicationForm.js` file
    const MedicationForm = MainComponent.addImport(
        "MedicationForm from '/src/components/MedicationForm/medicationForm.js'"
    );

    // Insert a custom form before Footer Component
    MainComponent.insertBeforeJSX('<Footer />', `<${MedicationForm} />`);
};
