import { Router } from 'express';
import { addToCart, getCart, removeFromCart } from '../controllers/cartController.js';

const router = Router();

router.get('/:sessionId', getCart);
router.post('/', addToCart);
router.delete('/:id', removeFromCart);

export default router;

