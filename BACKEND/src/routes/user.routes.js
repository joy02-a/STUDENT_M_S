import { Router } from "express";
// import { verifyUsers } from "../middlewares/Validateuser.middlewares.js";
import {Users, createDescription,getDescrip, descripOwner, Updatedescrip, deleteDescrip} from '../controllers/user.controllers.js'

const router = Router()

router.route("/Users").post(Users)
router.route("/createDescription").post(createDescription)
router.route("/getDescrip").get(getDescrip)
router.route("/descripOwner/:id").get(descripOwner)
router.route("/Updatedescrip/:id").put(Updatedescrip)
router.route("/deleteDescrip/:id").delete(deleteDescrip)
// router.route("/messages/:id").post(messages)

export default router
