import React, {useMemo} from "react";
import MEDICATION_OPERATIONS from "./medicationConfig.gql";
import {useQuery, useMutation} from "@apollo/client";
import Modal from '../Modal/modal';
import styles from "./medication.module.css";
import ButtonGroup from "@magento/venia-ui/lib/components/ButtonGroup";
import Button from "@magento/venia-ui/lib/components/Button";
import {useCartContext} from '@magento/peregrine/lib/context/cart';
import MINICART_OPERATIONS from '@magento/venia-ui/lib/components/MiniCart/miniCart.gql';
import UPDATE_MEDICATION_QUESTIONS from './medicationQuestions.gql';

const MedicationForm = ({isOpen, onClose, children}) => {
    /** Medication product SKU = 99999 */
    const medicationProductSku = '99999';

    /** Questions answer values */
    const questionValues = [];
    const handleClick = (id, value) => {
        questionValues.push([id, value]);
    };

    /** Set medication questions mutation - updateCartItems*/
    const {updateMedicationMutation} = UPDATE_MEDICATION_QUESTIONS;
    const [executeMutation, {data, loading, error}] = useMutation(updateMedicationMutation);
    const submitModal = async () => {
        const cartItemId = medicationProduct.uid;
        const quantity = medicationProduct.quantity;
        const question = JSON.stringify(
            Object.fromEntries(questionValues)
        );
        try {
            await executeMutation({
                variables: {
                    cartId,
                    cartItemId,
                    quantity,
                    question
                }
            });
            const elem = document.getElementById('medication-modal');
            elem.style.display = 'none';
        } catch (e) {
            console.error('Mutation error:', e);
        }
    };


    /** Receive medication configuration */
    const operations = MEDICATION_OPERATIONS;
    const {
        getStoreConfigQuery
    } = operations;
    const {data: storeConfigData} = useQuery(getStoreConfigQuery, {
        fetchPolicy: 'cache-and-network'
    });

    if (!storeConfigData || !storeConfigData.storeConfig.is_enabled_medication) {
        return null;
    }
    const config = storeConfigData.storeConfig;
    const questions = Object.entries(
        JSON.parse(config.medication_questions)
    );

    /** Receive cart data with products */
    const [{cartId}] = useCartContext();
    const miniCartOperations = MINICART_OPERATIONS;
    const {miniCartQuery} = miniCartOperations;
    const {data: miniCartData} = useQuery(miniCartQuery,
        {
            fetchPolicy: 'cache-and-network',
            nextFetchPolicy: 'cache-first',
            variables: {cartId},
            skip: !cartId,
            errorPolicy: 'all'
        }
    );
    if (!miniCartData || !miniCartData.cart.items.length) {
        return null;
    }

    /** Check products for needed SKU = 99999 */
    const productList = miniCartData.cart.items;
    const medicationProduct = productList.find(products => products.product.sku === medicationProductSku);
    if (!medicationProduct) {
        return null;
    }
    const elem = document.getElementById('medication-modal');
    elem.style.display = 'flex';

    return (
        <Modal modalId='medication-modal' style={'display:flex'} isOpen={isOpen} onClose={onClose} submitModal={submitModal} heading={'Medication Form'}>
            <h4 className={styles.formLabel}>
                {config.medication_form_label}
            </h4>
            {questions.map((question) => (
                <div className={styles.questionBlock}>
                    <p
                        className={styles.questionText}
                        key={question[0]}
                        data-id={question[0]}
                    >
                        {question[1].question_text}
                    </p>
                    <fieldset>
                        <Button
                            id={question[0] + '_yes'}
                            name={question[0]}
                            value={1}
                            onClick={() => handleClick(question[0], 1)}
                        >
                            Yes
                        </Button>
                        <Button
                            id={question[0] + '_no'}
                            name={question[0]}
                            value={0}
                            onClick={() => handleClick(question[0], 0)}
                        >
                            No
                        </Button>
                    </fieldset>
                </div>
            ))
            }
            {children}
        </Modal>
    );

};
export default MedicationForm;
