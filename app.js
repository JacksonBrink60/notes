//access a built in module for using the file system

const fs = require("fs");
let data = JSON.parse(fs.readFileSync("data.json"));
//console.log(getListOfDuckOwners());

//get a duck by its id:
function getUniqueListOfDuckIDs() {
    return data.map((duck) => duck.DuckID);
}

function getListOfDuckOwners() {
    return [...new Set(data.map((duck) => duck.Owner))];
}

function getDuckByID(id) {
    return data.filter((duck) => duck.DuckID == id);
}

//create an endpoint, so a client application could request this info:
//this is where express comes in!
const express = require("express");
const app = express(); //gives us a new server to handle requests.
const port = 3000;
app.use(express.json()); //takes any json coming in and attaches it to the req.body
// app.use((req, res, next) => {
//     console.log("I'm middleware!");
//     next();
// });

app.get("/", (req, res) => {
    res.send(data);
});

//query: http://something?name=bill "name=bill" is the query
//param: http://something/45 "45" is the param

//using a param:
app.get("/id/:id", (req, res) => {
    res.send(getDuckByID(req.params.id));
});

app.get("/owner/:owner", (req, res) => {
    res.send(
        data.filter((duck) => {
            return duck.Owner == req.params.owner;
        }),
    );
});

app.post("/", (req, res) => {
    //need to access the request body.
    const { DuckID, Date, Owner, DuckName } = req.body;
    //console.log(req.body);
    if (Date) {
        //append to data and save file
        data.push({
            DuckID: DuckID,
            Date: Date,
            Owner: Owner,
            DuckName: DuckName
        });
        fs.writeFileSync("data.json", JSON.stringify(data));
        res.send({ msg: "Added" });
    } else {
        res.status(400).send({
            msg: "Please include DuckId, Date, Owner, and DuckName",
        });
    }
});

app.delete("/id/:id", (req, res) => {
    const id = req.params.id;
    if (id) {
        //remove any element that has the given id:
        data = data.filter((duck) => duck.DuckID != id);
        fs.writeFileSync("data.json", JSON.stringify(data));
        res.send({
            msg: "All ducks with the given ID are removed from the list",
        });
    } else {
        res.status(400).send({
            msg: "Please include id",
        });
    }
});
app.listen(port, () => {
    console.log(`Server listening as http://localhost:${port}`);
    console.log('Working');
});