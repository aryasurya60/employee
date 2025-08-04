const express=require("express");
const app=express();
const port=4000
app.set('view engine','ejs')
const path=require('path');
const methodOverride=require("method-override");
app.set('views',path.join(__dirname,'views'))
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(express.static(path.join(__dirname,'public')));
app.use(express.static('public'));

const navbar=[{link:'/basic',name:"Home"},
    {link:'/basic/form',name:'Add Employee'}
]
const basicroutes=require('./routes/basicroute')(navbar);
app.use('/basic',basicroutes)





app.listen(port,()=>
    console.log(`server is running at ${port}`)

);





