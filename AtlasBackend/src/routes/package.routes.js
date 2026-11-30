import express from 'express'
import { authMiddleware } from '../middlewares/authMiddleware.middleware.js'
import { addPackage } from '../controllers/package/addPackage.controller.js'
import { addPackagePayment } from '../controllers/package/addPackagePayment.controller.js'
import { updatePackageDetails } from '../controllers/package/updatePackage.controller.js'
import { getPackageDetails } from '../controllers/package/getPackageDetails.controller.js'


const packageRouter = express.Router()


packageRouter.route("/add-package").post(authMiddleware, addPackage)

packageRouter.route("/add-package-payment").post(authMiddleware, addPackagePayment)

packageRouter.route("/update-package").patch(authMiddleware, updatePackageDetails)


packageRouter.route("/get-package-details/:packageId").get(authMiddleware, getPackageDetails)



export {packageRouter}