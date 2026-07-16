const { Router } = require('express');
const { submitContact } = require('../controllers/contactController');
const { validate } = require('../middleware/validate');
const { contactSchema } = require('../utils/schemas');

const router = Router();

router.post('/', validate(contactSchema), submitContact);

module.exports = router;
