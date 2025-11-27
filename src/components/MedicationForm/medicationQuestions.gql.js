import { gql } from '@apollo/client';
import {CartPageFragment} from "@magento/peregrine/lib/talons/CartPage/cartPageFragments.gql";
import {
    AvailableShippingMethodsCartFragment
} from "@magento/peregrine/lib/talons/CartPage/PriceAdjustments/ShippingMethods/shippingMethodsFragments.gql";

export const UPDATE_MEDICATION_QUESTIONS = gql`
    mutation UpdateMedicationQuestions(
        $cartId: String!
        $cartItemId: ID!
        $quantity: Float!
        $question: String
    ) {
        updateCartMedication(
            input: {
                cart_id: $cartId
                cart_items: [
                    {
                        cart_item_uid: $cartItemId,
                        quantity: $quantity,
                        medication_product_data: $question
                    }
                ]
            }
        ) {
            cart {
                id
                itemsV2 {
                    items{
                        id
                        uid
                        product {
                            name
                            id
                            uid
                            sku
                        }
                    }
                }
            }
        }
    }
`;

export default {
    updateMedicationMutation: UPDATE_MEDICATION_QUESTIONS
}
