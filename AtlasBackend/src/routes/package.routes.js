import express from 'express'
import { authMiddleware } from '../middlewares/authMiddleware.middleware.js'
import { addPackage } from '../controllers/package/addPackage.controller.js'
import { addPackagePayment } from '../controllers/package/addPackagePayment.controller.js'
import { updatePackageDetails } from '../controllers/package/updatePackage.controller.js'
import { getPackageDetails } from '../controllers/package/getPackageDetails.controller.js'
import { deletePackagePayment } from '../controllers/package/deletePackagePayment.controller.js'
import { packageSearcher } from '../controllers/package/packageSearcher.controller.js'
import { deletePackage } from '../controllers/package/deletePackage.controller.js'


const packageRouter = express.Router()


packageRouter.route("/add-package").post(authMiddleware, addPackage)

packageRouter.route("/package-searcher").post(authMiddleware, packageSearcher)

packageRouter.route("/add-package-payment").post(authMiddleware, addPackagePayment)

packageRouter.route("/update-package").patch(authMiddleware, updatePackageDetails)

packageRouter.route("/delete-package-payment").post(authMiddleware, deletePackagePayment)

packageRouter.route("/delete-package/:packageId").delete(authMiddleware, deletePackage)

packageRouter.route("/get-package-details/:packageId").get(authMiddleware, getPackageDetails)



export {packageRouter}