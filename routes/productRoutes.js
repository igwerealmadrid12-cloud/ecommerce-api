const router = require('express').Router();

const {
  createProduct,
  getProducts
} = require('../controllers/productController');

const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

router.get('/', getProducts);
router.post('/', auth, admin, createProduct);

module.exports = router;
