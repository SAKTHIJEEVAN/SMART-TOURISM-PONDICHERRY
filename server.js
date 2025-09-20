
// const { MongoClient, ServerApiVersion } = require('mongodb');
// const uri = "mongodb+srv://SAKTHIJEEVAN:SAKTHIJEEVAN@cluster0.yacx5za.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     await client.connect();
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     await client.close();
//   }
// }
// run().catch(console.dir);


const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

const uri = "mongodb+srv://SAKTHIJEEVAN:sakthi%40jeeva@cluster0.yacx5za.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Middleware
app.use(bodyParser.json());
app.use(cors());

let usersCollection;
async function connectDB() {
  try {
    await client.connect();
    const db = client.db('SmartTourismDB'); // your DB name
    usersCollection = db.collection('users'); // user collection
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error(err);
  }
}
connectDB();

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await usersCollection.findOne({ email: email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ message: 'Login successful!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
