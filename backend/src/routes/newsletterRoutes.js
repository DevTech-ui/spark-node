const { Router } = require('express');
const { subscribe } = require('../controllers/newsletterController');
const { validate } = require('../middleware/validate');
const { newsletterSchema } = require('../utils/schemas');

const router = Router();

router.post('/', validate(newsletterSchema), subscribe);

module.exports = router;
