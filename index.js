const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb')
const app = express()
const port = process.env.PORT || 3000;

app.use(cors())
app.use(express.json())

// fineaseUSER
// Lm6899YQ3PaXWyQe
const uri = "mongodb+srv://fineaseUSER:Lm6899YQ3PaXWyQe@cluster0.abvmfph.mongodb.net/?appName=Cluster0"

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

app.get("/", (req, res) => {
    res.send('Hello FinEase')
})

async function run() {
    try {
        await client.connect();

        const db = client.db("financeDB");
        const dataCollection = db.collection("main-data");

        app.get('/my-transaction', async (req, res) => {
            const cursor = dataCollection.find({});
            const result = await cursor.toArray();
            res.send(result)
        })

        app.post('/my-transaction', async (req, res) => {
            const data = req.body;
            const result = await dataCollection.insertOne(data)
            res.send(result)
        })

        app.put('/my-transaction/:id', async (req, res) => {
            const {id} = req.params
            const data = req.body;
            console.log(id);
            
            const filter = { _id: new ObjectId(id) }
            const update = {
                $set: data
            }

            const result = await dataCollection.updateOne(filter, update)
            res.send(result)
        })

        app.delete('/my-transaction/:id', async (req, res) => {
            const {id} = req.params;
            const filter = { _id: new ObjectId(id) };
            const result = await dataCollection.deleteOne(filter)
            res.send(result)
        })



        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log(`Running port is ${port}`);
})