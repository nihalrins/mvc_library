import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import bookRoutes from './routes/bookRoutes.js'

dotenv.config();


const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

app.use('/api/books',bookRoutes);

app.get('/',(req,res)=>{
    res.sendFiloe(process.cwd()+'/public/index.html');

})

const PORT=process.env.PORT || 3000;

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`server running at http://localhost:${PORT}`)
    })
})

