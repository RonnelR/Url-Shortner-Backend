import express from 'express'
import { getOriginalUrlController, redirectingUrlController } from '../Controller/urlController.js'

//route config
const router = express.Router()

//post route
router.post('/home',getOriginalUrlController)


//get route
router.get('/:code',redirectingUrlController)

export default router;