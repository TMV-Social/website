import clientPromise from '../../lib/mongodb';

export default async function handler(req, res) {
  const {method} = req;
  let isConnected;

  switch (method) {
    case 'POST':
      try {
        const client = await clientPromise;
        isConnected = true;
        await client.db().collection('leads').insertOne(req.body);
        res.status(201).json({success: true});
      } catch (error) {
        res.status(400).json({success: false});
        console.log(error);
      }
      break;
  }
}
