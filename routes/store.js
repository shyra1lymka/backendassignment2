const router = require('express').Router();
const store = require('../controllers/store');

router.get('/', store.home);
router.get('/about', store.about);
router.get('/contact', store.contact);
router.post('/contact', store.saveMessage);
router.get('/search', store.search);
router.get('/item/:id', store.item);

module.exports = router;
