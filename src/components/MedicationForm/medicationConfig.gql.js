import { gql } from '@apollo/client';

export const GET_STORE_CONFIG_DATA = gql`
    query getStoreConfigForMedication {
        storeConfig {
            store_code
            is_enabled_medication
            medication_form_label
            medication_questions
        }
    }
`;

export default {
    getStoreConfigQuery: GET_STORE_CONFIG_DATA
};
