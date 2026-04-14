export const initialCartState = {
    items: [],
};

export function init() {
    try {
        const savedCart = localStorage.getItem('cartItems');
        return savedCart ? { items: JSON.parse(savedCart) } : initialCartState;
    } catch {
        return initialCartState;
    }
}

export function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existing = state.items.find(
                item => item.id === action.payload.id
            );
            if (existing) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }

            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }],
            };
        }

        case "REMOVE_ITEM":
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload.id),
            };

        case "INCREASE_QTY":
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ),
            };

        case "DECREASE_QTY":
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0),
            };

        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}