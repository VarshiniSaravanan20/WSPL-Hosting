
 // 1. Create an array of 5 server objects
const servers = [
    {
        name: "Linux Server",
        city: "Chennai",
        status: "Running",
        load: 45
    },
    {
        name: "Windows Server",
        city: "Bangalore",
        status: "Down",
        load: 0
    },
    {
        name: "Cloud Server",
        city: "Mumbai",
        status: "Running",
        load: 72
    },
    {
        name: "Database Server",
        city: "Coimbatore",
        status: "Down",
        load: 0
    },
    {
        name: "Web Server",
        city: "Hyderabad",
        status: "Running",
        load: 60
    }
];

// 2. Loop through servers and display details
let downCount = 0;

for (const server of servers) {

    console.log(
        `Server: ${server.name} | City: ${server.city} | Status: ${server.status} | Load: ${server.load}%`
    );

    if (server.status === "Down") {
        downCount++;
    }
}

// Display total down servers
console.log("Total servers down:", downCount);


// 3. Create client profile as a JSON string
const clientJson = `{
    "name": "Varshini",
    "plan": "Business Hosting",
    "domains": [
        "varshini.com",
        "varshini.in",
        "varshini.dev"
    ],
    "contact": {
        "phone": "9876543210"
    }
}`;


// 4. Parse JSON string into JavaScript object
const client = JSON.parse(clientJson);


// 5. Display client information
console.log("Client Name:", client.name);

console.log("First Domain:", client.domains[0]);

console.log(
    "Contact Phone:",
    client.contact?.phone ?? "Not available"
);
