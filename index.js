const http = require('http');

const users = [
    {id:1, name: "Raj Mandal", email: "raj.mandal@example.com"},
    {id: 2, name: "Chiku", email: "chiku@example.com"},
    {id: 3, name: "Sanjay  ", email: "sanjay@example.com"},
];

const server = http.createServer((req, res) =>{
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(users));
})
server.listen(3000, () => {
    console.log('Server is running on port 3000');
} );