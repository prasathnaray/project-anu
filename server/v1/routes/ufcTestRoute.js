const express = require('express');
const { saveUfcTest, getUfcTest } = require('../controller/ufcTestController');

const router = express.Router();
router.put('/ufc-tests/:resourceId', saveUfcTest);
router.get('/ufc-tests/:resourceId', getUfcTest);

module.exports = router;
