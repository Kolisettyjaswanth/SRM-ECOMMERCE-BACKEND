const express=require('express')
let cors=require('cors')
let compression=require('compression')
let helmet=require('helmet')
let morgan=require('morgan')
const dotenv=require('dotenv').config()
let connection=require('./config/db')
const app=express();
const port=process.env.PORT
let limiter=require('./middlewares/ratelimit')

let productroutes=require('./routes/productroutes')
let authroutes=require('./routes/authroutes')

//middlewares
app.use(express.json())

app.use(cors())

app.use(limiter)

app.use(compression())

app.use(morgan('dev'))

app.use(helmet())

app.use('/products',productroutes)
app.use('/auth',authroutes)

app.disable('x-powered-by');


app.listen(port,()=>{
    console.log(`server is running on ${port}`)
    connection();
})