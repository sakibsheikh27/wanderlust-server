import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { MongoClient } from 'mongodb';

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());



const client = new MongoClient(process.env.MONGODB_URI);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const mongoClient = await connectToMongoDB();
const db = mongoClient.db('wanderlust');
const destinationCollection = db.collection('destionation');


app.get('/', (req, res)=>{
    res.send('Hello World');
})

app.post('/add-destination', async(req, res)=>{
    const data = req.body;
    const result = await destinationCollection.insertOne(data);
    res.send(result)
    console.log(result)
})

app.get('/destination', async(req, res)=>{
    const result =await destinationCollection.find().toArray();
    res.send(result);
})


app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
});