const { MongoClient } = require("mongodb")

const{url} = require("./env.json")

const client = new MongoClient(url)

const dbName = "HelloWorld"

async function main() {
    // Use connect method to connect to the server
    await client.connect();
    console.log('Connected successfully to server');
    const db = client.db(dbName);
    const collection = db.collection('names');

    // the following code examples can be pasted here...
    // Find a document in the collection
    // const findResult = collection.find({}).toArray();
    // findResult.then((res) => {
    //     console.log(res)
    // }).catch((err) => {
    //     console.log(err)
    // })
    // console.log('Found documents =>', findResult);
    // Insert a document in the collection
    // const data = {
    //     "profession": "SWE"
    // }

    // const insertResult = await collection.insertMany([data]);
    // console.log('Inserted documents =>', insertResult);

    const result = await collection.find({firstname:"Akshat"}).toArray()
    console.log(result)

    return 'done.';
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());