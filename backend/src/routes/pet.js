import express from "express";
import petController from "../controller/pet.js";
import upload from "../utils/cloudinaryConfig.js";

//Router() nos ayuda a colocar los metodos que tendrá el endpoint

const router = express.Router();

router.route("/")
.get(petController.getPet)
.post(upload.single("photo"), petController.insertPet)

router.route("/search-species")
.post(petController.searchBySpecies)

router.route("/Mayores")
.get(petController.getpetMayores)

router.route("/count")
.get(petController.countPets)

router.route("/:id")
.put(upload.single("photo"), petController.updatePet)
.delete(petController.deletePet)
.get(petController.getPetById)

export default router;