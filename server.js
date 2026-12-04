
import express from "express";

const app = express();
app.use(express.json());

const PORT = 5000;

// In-memory patient data
let patients = [
    {
        id: 1,
        name: "Benjamin",
        age: 24,
        gender: "Male"
    },
    {
        id: 2,
        name: "Farrah",
        age: 24,
        gender: "Female"
    }
];

// 1. GET ALL PATIENTS
app.get("/api/patients", (req, res) => {
    return res.status(200).json(patients);
});

// 2. GET PATIENT BY ID
app.get("/api/patients/:id", (req, res) => {
    const patientId = Number(req.params.id);

    if (!Number.isInteger(patientId) || patientId <= 0) {
        return res.status(400).json({
            error: "Invalid patient ID"
        });
    }

    const patient = patients.find(patient => patient.id === patientId);

    if (!patient) {
        return res.status(404).json({
            error: "Patient not found"
        });
    }

    return res.status(200).json(patient);
});

// 3. CREATE A NEW PATIENT
app.post("/api/patients", (req, res) => {
    const { name, age, gender } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            error: "Patient name is required"
        });
    }

    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            error: "Age must be a positive integer"
        });
    }

    if (gender !== "Male" && gender !== "Female") {
        return res.status(400).json({
            error: "Gender must be Male or Female"
        });
    }

    const highestId = patients.length
        ? Math.max(...patients.map(patient => patient.id))
        : 0;

    const newPatient = {
        id: highestId + 1,
        name: name.trim(),
        age,
        gender
    };

    patients.push(newPatient);

    return res.status(201).json(newPatient);
});

// 4. REPLACE A PATIENT (PUT)
app.put("/api/patients/:id", (req, res) => {
    const patientId = Number(req.params.id);

    if (!Number.isInteger(patientId) || patientId <= 0) {
        return res.status(400).json({
            error: "Invalid patient ID"
        });
    }

    const patient = patients.find(patient => patient.id === patientId);

    if (!patient) {
        return res.status(404).json({
            error: "Patient not found"
        });
    }

    const { name, age, gender } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            error: "Patient name is required"
        });
    }

    if (!Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            error: "Age must be a positive integer"
        });
    }

    if (gender !== "Male" && gender !== "Female") {
        return res.status(400).json({
            error: "Gender must be Male or Female"
        });
    }

    const updatedPatient = {
        ...patient,
        name: name.trim(),
        age,
        gender
    };

    patients = patients.map(patient =>
        patient.id === patientId ? updatedPatient : patient
    );

    return res.status(200).json(updatedPatient);
});

// 5. PARTIALLY UPDATE A PATIENT (PATCH)
app.patch("/api/patients/:id", (req, res) => {
    const patientId = Number(req.params.id);

    if (!Number.isInteger(patientId) || patientId <= 0) {
        return res.status(400).json({
            error: "Invalid patient ID"
        });
    }

    const patient = patients.find(patient => patient.id === patientId);

    if (!patient) {
        return res.status(404).json({
            error: "Patient not found"
        });
    }

    const { name, age, gender } = req.body;

    if (name !== undefined &&
        (typeof name !== "string" || name.trim() === "")) {
        return res.status(400).json({
            error: "Name must be a non-empty string"
        });
    }

    if (age !== undefined &&
        (!Number.isInteger(age) || age <= 0)) {
        return res.status(400).json({
            error: "Age must be a positive integer"
        });
    }

    if (gender !== undefined &&
        gender !== "Male" && gender !== "Female") {
        return res.status(400).json({
            error: "Gender must be Male or Female"
        });
    }

    const updatedPatient = {
        ...patient,
        ...(name !== undefined && { name: name.trim() }),
        ...(age !== undefined && { age }),
        ...(gender !== undefined && { gender })
    };

    patients = patients.map(patient =>
        patient.id === patientId ? updatedPatient : patient
    );

    return res.status(200).json(updatedPatient);
});

// 6. DELETE A PATIENT
app.delete("/api/patients/:id", (req, res) => {
    const patientId = Number(req.params.id);

    if (!Number.isInteger(patientId) || patientId <= 0) {
        return res.status(400).json({
            error: "Invalid patient ID"
        });
    }

    const patient = patients.find(patient => patient.id === patientId);

    if (!patient) {
        return res.status(404).json({
            error: "Patient not found"
        });
    }

    patients = patients.filter(patient => patient.id !== patientId);

    return res.status(200).json({
        message: "Patient deleted successfully",
        deletedPatient: patient
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
