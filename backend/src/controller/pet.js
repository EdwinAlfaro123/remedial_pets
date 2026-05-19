//Aqui en el controlador vamos a definiar las funciones que ejecutaran los metodos de los endpoints

//Importamos el modelo de pizza para poder usarlo en las funciones
//Paso 1: Creo un array de metodos

const petController = {};

//Importo el Schema a utilizar
import petModel from "../models/pet.js";
import {v2 as cloudinary} from "cloudinary";

//SELECT
petController.getPet = async (req, res) => {
    try {
        const pets = await petModel.find();
        return res.status(200).json(pets);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
};

petController.getPetById = async ( req, res ) =>{
    try {
        const pet = await petModel.findById(req.params.id)

        if(!pet){
            return res.status(404).json({message: "Not Found"})
        }

        return res.status(200).json(pet)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

//INSERT
petController.insertPet = async (req, res) => {
    try {
        //Paso 1: Solicitar los datos que se guardaran
        const {name, species, age, owner, status} = req.body;
        //Paso 2: Guardo en el model
        const newPet = new petModel({
            name,
            species,
            age,
            owner,
            status,
            photo: req.file.path,
            public_id: req.file.filename
        });
        //Paso 3: Guardar todo en la base de datos
        await newPet.save();
        return res.status(200).json({message: "Mascota insertado correctamente"});
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
};

petController.searchBySpecies = async (req, res) => {
    try {
        const {species} = req.body

        const pets = await petModel.find({
            species: {$regex: species, $options: "i"}
        })

        if(!pets){
            return res.status(404).json({message: "Mascota Not Found with this name"})
        }

        return res.status(200).json(pets)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

petController.getpetMayores = async (req, res) => {
    try {
        const petMayores = await petModel.find({age: {$gt:1}})

        if(!petMayores){
            return res.status(404).json({message: "No hay pizzas con stock bajo"})
        }

        return res.status(200).json(petMayores)
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

petController.countPets = async (req, res) => {
    try {
        const count = await petModel.countDocuments()
        return res.status(200).json({count})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
}

//UPDATE
petController.updatePet = async (req, res) => {
    try {
        //Paso 1: pido los nuevos valores
        const {name, species, age, owner, status} = req.body;
        const petFound = await petModel.findById(req.params.id);

        const updatedData= {
            name,
            species,
            age,
            owner,
            status
        }

        //Si viene alaguna imagen
        if(req.file){
            //Eliminar la imagen anterior de Cloudinary
            await cloudinary.uploader.destroy(petFound.public_id);
            
            updatedData.photo = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        //Actualizamos los valores en la base de datos

        await petModel.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {new: true}
        );

        return res.status(200).json({message: "Mascota actualizado correctamente"});
    } catch (error) {
        console.log("error" + error);
        res.status(500).json({message: "Internal Server Error"});
    }
};

//DELETE
petController.deletePet = async (req, res) => {
    try {
        const petFound = await petModel.findById(req.params.id);

        await cloudinary.uploader

        await petModel.findByIdAndDelete(req.params.id);
        res.status(200).json({message: "Mascota eliminada correctamente"});
    } catch (error) {
        console.log("error" + error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export default petController