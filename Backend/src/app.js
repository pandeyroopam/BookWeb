import express from 'express';

const app = express();

app.get('/', (req, res)=>{
     res.send(req);
})

export default app;
