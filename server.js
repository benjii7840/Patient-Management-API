/*Import Express.
Create an Express application.
Tell the application to listen on port 5000.
Print "Server running on port 5000" when it starts.*/


import express from "express"

const app = express();
app.use(express.json())
const PORT = 5000

const patients = [{
    id: 1,
    name : "Benjamin",
    age: 24,
    gender: "Male"
}, {
    id: 2,
    name : "Farrah",
    age: 24,
    gender: "Female"

}
]

app.get("/api/patients", (req, res) => {
    res.json(patients)
})

app.get("/api/patients/:id", (req, res) => {
        const patientId = Number(req.params.id)
         if(Number.isNaN(patientId)){
           return  res.status(400).json({error: "No new patient found"})
        }
        if(!Number.isInteger(patientId) || patientId <= 0){
             return  res.status(400).json({error: "No new patient found"})
        }
        const newPatient = patients.find(patient => patient.id === patientId)
            if(!newPatient){
                return res.status(404).json({
                error: "Invalid patient ID"
                });
            }
        res.json(newPatient)
   
});

app.post("/api/patients", (req, res) => {
    const highestId = patients.length
    ? Math.max(...patients.map(patient => patient.id))
    : 0;
     if (!req.body.name || req.body.name.trim() === "") {
    return res.status(400).json({
        error: "Patient name is required"
        
    });}
    if (!Number.isInteger(req.body.age) || req.body.age <= 0) {
    return res.status(400).json({
        error: "Age must be a positive integer"
    });}
     
    if(req.body.gender !== "Male" && req.body.gender !== "Female"){
        return res.status(400).json({error: "Gender has to be Male or Female"})
    } 
     
    const newPatient = {
        id: highestId + 1,
        name: req.body.name,
        age: req.body.age,
        gender: req.body.gender
    
    };
    
    patients.push(newPatient);
    return res.status(201).json(newPatient);
    
});

app.put("/api/patients/:id", (req, res) => {
      if (!req.body.name || req.body.name.trim() === "") {
    return res.status(400).json({
        error: "Patient name is required"
        
    });}
    const patientId = req.params.id
    const wholeNumber = Number(patientId)
    if(!Number.isInteger(wholeNumber) || wholeNumber <= 0){
        return res.status(400).json({error: "Number is not valid"})
    }
    if (!Number.isInteger(req.body.age) || req.body.age <= 0) {
    return res.status(400).json({
        error: "Age must be a positive integer"
    });}
     
    if(req.body.gender !== "Male" && req.body.gender !== "Female"){
        return res.status(400).json({error: "Gender has to be Male or Female"})
    } 
   const patient = patients.find(patient => patient.id === wholeNumber);
   if(!patient){
    return res.status(404).json({error: "Patient not found"})
   }
   const updatedPatient = {
    ...patient,
    name: req.body.name,
    age: req.body.age,
    gender: req.body.gender
};

updatedPatient.map(patient => patient.id === wholeNumber){
    
}

});

app.listen(PORT, () => {
    console.log("server is running on port 5000")
})



