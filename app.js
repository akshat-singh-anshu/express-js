const express = require('express');

const app = express();

app.use((req, res, next)=>{
    console.log("first dummy middleware" , req.method, req.url);
    next();
});
app.use((req, res, next)=>{
    console.log("second dummy middleware", req.method, req.url);
    next();
});
//app.use((req, res, next)=>{
    //console.log("third dummy middleware", req.method, req.url);
    //res.send("<h1> welcome to express js </h1>");
//});
app.get("/",(req, res, next)=>{
    console.log("handeling / for GET", req.url, req.method);
    res.send(`<h1> welcome to express js</h1>`);
})
app.get("/contact-us",(req, res, next)=>{
    console.log("handeling / for GET", req.url, req.method);
    res.send(`
        <h1> please give you details here</h1>
        <form action="/contact-us" method="POST">
             <input type="text" name="name" placeholder="enter your name"/>
                <input type="email" name="email" placeholder="enter your email"/>
                <input type="submit"></input>
            </form>
        `);
});

app.post("/contact-us",(req, res, next)=>{
    console.log("handeling / for POST", req.url, req.method);
    res.send(` <h1> thankyou for detail</h1>
        <p> we will contact you soon</p>
        <a href="/">go to home</a>
    `);
}

    );



const PORT = 3003;
app.listen(PORT, ()=>{
    console.log(`server running on address http://localhost:${PORT}`);
});